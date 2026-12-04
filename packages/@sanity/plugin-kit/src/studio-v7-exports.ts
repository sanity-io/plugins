import {defineRule, type ESTree, type Fixer} from '@oxlint/plugins'

import {studioTargets} from './constants.ts'
import {findPackageJson} from './package-json.ts'
import {
  compareVersions,
  formatVersion,
  parseVersion,
  readSanityRange,
  type Version,
} from './sanity-peer-range.ts'

/** One entry of `v7-export-changes.json`. */
export interface ExportChange {
  name: string
  from: string
  kind: string
  fate: string
  to?: string
  toName?: string
  /** For a move to a `sanity` entry: the first v6 release that exports it from `to`. */
  v6Since?: string
  note?: string
  tags?: {v6: string; v7: string}
}

/** The data `scripts/generate-v7-export-changes.ts` writes. */
export interface ExportChangesData {
  /** The last stable v6 release, and the next one that is planned. */
  v6Releases: {publishedThrough: string; planned: string}
  changes: readonly ExportChange[]
  /** The names of each internals entry by the first v6 release that exports them there. */
  internalsFirstAvailable: Record<string, Record<string, readonly string[]>>
}

const INTERNALS = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
/** Internals entries that only lazily loaded code may import (the studio's first-load rule). */
const LAZY_ENTRIES = new Set([`${INTERNALS}/lazy`, `${INTERNALS}/structure`])

const DEFAULT_V6_FLOOR = readSanityRange(studioTargets['v6-v7'].peerDependencies.sanity)!.v6!

type Declaration = ESTree.ImportDeclaration | ESTree.ExportNamedDeclaration
type Specifier = ESTree.ImportDeclarationSpecifier | ESTree.ExportSpecifier

function nameOf(node: ESTree.ModuleExportName): string {
  return node.type === 'Literal' ? node.value : node.name
}

/** The name the specifier takes from the module it imports or re-exports from. */
function sourceNameOf(specifier: Specifier): string | undefined {
  if (specifier.type === 'ImportSpecifier') return nameOf(specifier.imported)
  if (specifier.type === 'ExportSpecifier') return nameOf(specifier.local)
  return undefined
}

function movedText(specifier: Specifier, change: ExportChange): string {
  const name = change.toName ?? change.name
  const typePrefix =
    (specifier.type === 'ImportSpecifier' && specifier.importKind === 'type') ||
    (specifier.type === 'ExportSpecifier' && specifier.exportKind === 'type')
      ? 'type '
      : ''
  const alias =
    specifier.type === 'ExportSpecifier' ? nameOf(specifier.exported) : specifier.local.name
  return `${typePrefix}${alias === name ? name : `${name} as ${alias}`}`
}

/**
 * Rewrites the declaration so every given moved name is imported (or re-exported) from where v7
 * exports it, under the same local name. The other specifiers stay on the original statement.
 */
function fixDeclaration(
  fixer: Fixer,
  node: Declaration,
  moved: Map<Specifier, ExportChange>,
  getText: (node: ESTree.Node) => string,
) {
  const quote = node.source!.raw?.[0] ?? "'"
  const semicolon = getText(node).trimEnd().endsWith(';') ? ';' : ''
  const keyword = node.type === 'ImportDeclaration' ? 'import' : 'export'
  const kind =
    (node.type === 'ImportDeclaration' ? node.importKind : node.exportKind) === 'type'
      ? 'type '
      : ''
  const statement = (head: string, source: string) =>
    `${keyword} ${kind}${head} from ${quote}${source}${quote}${semicolon}`

  const byTarget = new Map<string, string[]>()
  for (const [specifier, change] of moved) {
    const texts = byTarget.get(change.to!) ?? []
    texts.push(movedText(specifier, change))
    byTarget.set(change.to!, texts)
  }

  const kept = node.specifiers.filter((specifier) => !moved.has(specifier))
  const defaults = kept.filter((specifier) => specifier.type === 'ImportDefaultSpecifier')
  const named = kept.filter((specifier) => specifier.type !== 'ImportDefaultSpecifier')
  const statements: string[] = []
  if (kept.length > 0) {
    const parts = [
      ...defaults.map((specifier) => getText(specifier)),
      ...(named.length > 0 ? [`{${named.map((specifier) => getText(specifier)).join(', ')}}`] : []),
    ]
    statements.push(statement(parts.join(', '), node.source!.value))
  }
  for (const [target, texts] of byTarget)
    statements.push(statement(`{${texts.join(', ')}}`, target))

  return fixer.replaceText(node, statements.join('\n'))
}

function lazyNote(target: string): string {
  return LAZY_ENTRIES.has(target)
    ? ' That entry is only for code that is loaded lazily: import it from a component that is loaded with React `lazy()`, and keep hooks as plain imports inside that component.'
    : target.startsWith(INTERNALS)
      ? ' Exports of the internals entries can change in any release.'
      : ''
}

function movedAdvice(change: ExportChange): string {
  const name = change.toName ? `\`${change.toName}\`` : 'it'
  const target = change.to!
  if (!target.startsWith('sanity')) {
    return `Import ${name} from \`${target}\` instead, and add \`${target.split('/').slice(0, 2).join('/')}\` to the plugin's dependencies.`
  }
  const since = change.v6Since ? `, which Studio v6 exports from ${change.v6Since} too` : ''
  return `Import ${name} from \`${target}\` instead${since}.${lazyNote(target)}`
}

/**
 * The lowest Studio v6 version the plugin supports: the v6 floor of the `sanity` peer range in its
 * package.json, or `null` when it supports no v6 (the `v7` target). A range this does not read,
 * such as `catalog:`, counts as the kit's default.
 */
function v6FloorOf(filename: string): Version | null {
  const json = findPackageJson(filename)?.json
  if (json?.sanityPlugin?.studio === 'v7') return null
  const range = json?.peerDependencies?.['sanity']
  const read = range === undefined ? undefined : readSanityRange(range)
  return read ? read.v6 : DEFAULT_V6_FLOOR
}

/** `v6Since` when it is above `floor`, as the version to raise the floor to. */
function aboveFloor(v6Since: string | undefined, floor: Version | null): string | undefined {
  if (!floor || v6Since === undefined) return undefined
  const since = parseVersion(v6Since)
  return since && compareVersions(since, floor) > 0 ? v6Since : undefined
}

/**
 * The rule for one set of export changes, so tests can run it on their own data.
 */
export function studioV7Exports({v6Releases, changes, internalsFirstAvailable}: ExportChangesData) {
  const publishedThrough = parseVersion(v6Releases.publishedThrough)
  const bySource = new Map<string, Map<string, ExportChange>>()
  /** The first v6 release that exports each name, by the entry it exports it from. */
  const sinceByTarget = new Map<string, Map<string, string>>()
  for (const [entry, releases] of Object.entries(internalsFirstAvailable)) {
    const names = new Map<string, string>()
    for (const [release, released] of Object.entries(releases)) {
      for (const name of released) names.set(name, release)
    }
    sinceByTarget.set(entry, names)
  }
  for (const change of changes) {
    let names = bySource.get(change.from)
    if (!names) bySource.set(change.from, (names = new Map()))
    names.set(change.name, change)
    if (change.fate === 'moved' && change.to && change.v6Since) {
      let targets = sinceByTarget.get(change.to)
      if (!targets) sinceByTarget.set(change.to, (targets = new Map()))
      targets.set(change.toName ?? change.name, change.v6Since)
    }
  }

  /** Says so when `since` is only planned. */
  function plannedNote(since: string): string {
    const version = parseVersion(since)
    return version && publishedThrough && compareVersions(version, publishedThrough) > 0
      ? ` (${since} is planned, but not published as a stable release yet)`
      : ''
  }

  return defineRule({
    meta: {
      type: 'problem',
      docs: {
        description:
          "Experimental. Disallow imports of `sanity` exports that Studio v7 moves, removes or makes `@internal`, from the v6 to v7 export changes report, and imports that the plugin's v6 floor does not have. Moved imports are rewritten to the new path when the plugin's v6 floor exports it there.",
      },
      fixable: 'code',
      messages: {
        moved: '`{{name}}` from `{{from}}` moved in Studio v7. {{advice}}',
        movedAboveFloor:
          "`{{name}}` from `{{from}}` moved in Studio v7 to `{{to}}`, which Studio v6 only exports from {{since}}{{planned}}, and this plugin's `sanity` peer range allows v6 from {{floor}}. Raise the v6 part of the range to `^{{since}}` and import it from `{{to}}`, or keep this import, with a disable comment, until the plugin can raise it.{{lazy}}",
        aboveFloor:
          "`{{name}}` from `{{from}}` is only exported by Studio v6 from {{since}}{{planned}}, and this plugin's `sanity` peer range allows v6 from {{floor}}. Raise the v6 part of the range to `^{{since}}`.",
        notOnV6:
          "`{{name}}` from `{{from}}` is not exported by any Studio v6 release, and this plugin's `sanity` peer range allows v6. Keep it out of code that runs on v6, or support Studio v7 only.",
        removed: '`{{name}}` from `{{from}}`: {{note}}',
        internal:
          '`{{name}}` from `{{from}}` is `@internal` on Studio v7 (`@{{v6}}` on v6): it can change or disappear in any release.',
      },
      schema: [],
    },
    create(context) {
      const floor = v6FloorOf(context.filename)
      const floorText = floor ? formatVersion(floor) : ''

      function check(node: Declaration) {
        const source = node.source?.value
        if (!source) return
        const names = bySource.get(source)
        const targets = sinceByTarget.get(source)
        if (!names && !targets) return

        const fixable = new Map<Specifier, ExportChange>()
        for (const specifier of node.specifiers) {
          const sourceName = sourceNameOf(specifier)
          const change = sourceName === undefined ? undefined : names?.get(sourceName)
          if (change?.fate === 'moved' && !aboveFloor(change.v6Since, floor)) {
            fixable.set(specifier, change)
          }
        }

        let fixed = false
        for (const specifier of node.specifiers) {
          const sourceName = sourceNameOf(specifier)
          if (sourceName === undefined) continue
          const change = names?.get(sourceName)
          if (!change) {
            if (!targets || !floor) continue
            const v6Since = targets.get(sourceName)
            if (v6Since === undefined) {
              if (internalsFirstAvailable[source]) {
                context.report({
                  node: specifier,
                  messageId: 'notOnV6',
                  data: {name: sourceName, from: source},
                })
              }
              continue
            }
            const since = aboveFloor(v6Since, floor)
            if (since) {
              context.report({
                node: specifier,
                messageId: 'aboveFloor',
                data: {
                  name: sourceName,
                  from: source,
                  since,
                  planned: plannedNote(since),
                  floor: floorText,
                },
              })
            }
            continue
          }
          const data = {name: change.name, from: change.from}
          if (change.fate === 'moved') {
            const since = aboveFloor(change.v6Since, floor)
            const to = change.to!
            if (since) {
              context.report({
                node: specifier,
                messageId: 'movedAboveFloor',
                data: {
                  ...data,
                  to,
                  since,
                  planned: plannedNote(since),
                  floor: floorText,
                  lazy: lazyNote(to),
                },
              })
            } else {
              context.report({
                node: specifier,
                messageId: 'moved',
                data: {...data, advice: movedAdvice(change)},
                // One fix rewrites every fixable moved specifier of the declaration, so only the
                // first report carries it and the fixes cannot overlap.
                fix: fixed
                  ? undefined
                  : (fixer) =>
                      fixDeclaration(fixer, node, fixable, (n) => context.sourceCode.getText(n)),
              })
              fixed = true
            }
          } else if (change.fate === 'removed') {
            context.report({
              node: specifier,
              messageId: 'removed',
              data: {...data, note: change.note ?? ''},
            })
          } else if (change.fate === 'kept') {
            context.report({
              node: specifier,
              messageId: 'internal',
              data: {...data, v6: change.tags?.v6 ?? ''},
            })
          }
        }
      }

      return {ImportDeclaration: check, ExportNamedDeclaration: check}
    },
  })
}
