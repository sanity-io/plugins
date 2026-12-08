import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import path from 'node:path'

import {findPackageJson} from './package-json.ts'

/** One export change, as `plugin-kit/studio-v7-exports` reads it. */
export interface ExportChange {
  name: string
  from: string
  kind: string
  fate: string
  to?: string
  toName?: string
  /**
   * For a move to a `sanity` entry: the first v6 release that exports it from `to`, or `null` when
   * no v6 release does.
   */
  v6Since?: string | null
  note?: string
  tags?: {v6: string; v7: string}
}

export interface ExportChangesData {
  /** The last stable v6 release, and the next one that is planned. */
  v6Releases: {publishedThrough: string; planned: string}
  changes: readonly ExportChange[]
  /** The names of each internals entry by the first v6 release that exports them there. */
  internalsFirstAvailable: Record<string, Record<string, readonly string[]>>
}

interface PublishedChange {
  movedTo?: string
  name?: string
  removed?: string
  kind?: string
  v6Since?: string | null
}

/** `lib/export-changes.json` of `sanity`: v6 entries, then export names, plus `$` metadata keys. */
export interface PublishedExportChanges {
  $v6?: {
    releases: ExportChangesData['v6Releases']
    internalsFirstAvailable: ExportChangesData['internalsFirstAvailable']
  }
  $internal?: Record<string, Record<string, {kind?: string; v6Tag: string}>>
  [entry: string]: unknown
}

/**
 * The data `plugin-kit/studio-v7-exports` reads from the file `sanity` publishes, or `undefined`
 * for a file without the `$v6` facts (the runtime-only file of the first v7 releases), which the
 * rule can't check v6 floors with.
 */
export function fromSanity(published: PublishedExportChanges): ExportChangesData | undefined {
  if (!published.$v6) return undefined
  const changes: ExportChange[] = []
  for (const [from, names] of Object.entries(published)) {
    if (from.startsWith('$')) continue
    for (const [name, change] of Object.entries(names as Record<string, PublishedChange>)) {
      const kind = change.kind ?? 'runtime'
      if (change.movedTo !== undefined) {
        changes.push({
          name,
          from,
          kind,
          fate: 'moved',
          to: change.movedTo,
          ...(change.name === undefined ? {} : {toName: change.name}),
          ...(change.v6Since === undefined ? {} : {v6Since: change.v6Since}),
        })
      } else if (change.removed !== undefined) {
        changes.push({name, from, kind, fate: 'removed', note: change.removed})
      }
    }
  }
  for (const [from, names] of Object.entries(published.$internal ?? {})) {
    for (const [name, {kind, v6Tag}] of Object.entries(names)) {
      changes.push({
        name,
        from,
        kind: kind ?? 'runtime',
        fate: 'kept',
        tags: {v6: v6Tag, v7: 'internal'},
      })
    }
  }
  return {
    v6Releases: published.$v6.releases,
    changes,
    internalsFirstAvailable: published.$v6.internalsFirstAvailable,
  }
}

/** `lib/export-changes.json` of the `sanity` that `from` resolves, or `undefined` without one. */
export function sanityExportChangesFile(from: string): string | undefined {
  try {
    const root = path.dirname(createRequire(from).resolve('sanity/package.json'))
    return path.join(root, 'lib/export-changes.json')
  } catch {
    return undefined
  }
}

const read = new Map<string, ExportChangesData | undefined>()

/** The data in an export changes file, or `undefined` when it is missing or has no `$v6` facts. */
export function readExportChanges(file: string): ExportChangesData | undefined {
  if (read.has(file)) return read.get(file)
  let data: ExportChangesData | undefined
  try {
    data = fromSanity(JSON.parse(readFileSync(file, 'utf8')))
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
  read.set(file, data)
  return data
}

const byPackage = new Map<string, ExportChangesData | undefined>()

/**
 * The export changes `plugin-kit/studio-v7-exports` checks a file against: those the `sanity` its
 * package resolves ships, or `undefined` when that `sanity` ships none with the `$v6` facts, as on
 * Studio v6 and the first v7 prereleases.
 */
export function exportChangesFor(filename: string): ExportChangesData | undefined {
  const dir = findPackageJson(filename)?.dir ?? path.dirname(filename)
  if (!byPackage.has(dir)) {
    const file = sanityExportChangesFile(path.join(dir, 'package.json'))
    byPackage.set(dir, file ? readExportChanges(file) : undefined)
  }
  return byPackage.get(dir)
}
