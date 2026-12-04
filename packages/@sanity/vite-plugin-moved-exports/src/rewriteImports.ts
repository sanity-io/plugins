import MagicString, {type SourceMap} from 'magic-string'
import {parseSync, type ESTree} from 'vite'

import {findConfigOptions, type ConfigOption} from './configOptions'
import type {MovedExports} from './movedExports'

export interface RewrittenImport {
  name: string
  from: string
  to: string
}

export interface RewriteResult {
  /** The rewritten module, or `null` when only `configOptions` were found. */
  code: string | null
  map: SourceMap | null
  rewritten: RewrittenImport[]
  /** Whether the default export was passed through `wrapDefaultExport`. */
  wrapped: boolean
  configOptions: ConfigOption[]
}

export interface RewriteOptions {
  /** Pass the module's default export through this named export of another module. */
  wrapDefaultExport?: {name: string; from: string}
  /** Look for studio config options the config bridge handles. */
  findConfigOptions?: boolean
}

/** Matches modules with an `import … from` or `export … from` statement for `sanity` or one of its entries. */
export const IMPORTS_SANITY = /\bfrom\s*["']sanity(?:\/[^"']*)?["']/

type Specifier =
  | ESTree.ImportSpecifier
  | ESTree.ImportDefaultSpecifier
  | ESTree.ImportNamespaceSpecifier
  | ESTree.ExportSpecifier

function nameOf(node: ESTree.ModuleExportName): string {
  return node.type === 'Literal' ? node.value : node.name
}

/** The name a specifier reads from the module it imports or re-exports from, if it is a moved value. */
function movedName(specifier: Specifier, moved: Map<string, string>): string | undefined {
  switch (specifier.type) {
    case 'ImportDefaultSpecifier':
    case 'ImportNamespaceSpecifier':
      return undefined
    case 'ImportSpecifier': {
      if (specifier.importKind === 'type') return undefined
      const name = nameOf(specifier.imported)
      return moved.has(name) ? name : undefined
    }
    case 'ExportSpecifier': {
      if (specifier.exportKind === 'type') return undefined
      const name = nameOf(specifier.local)
      return moved.has(name) ? name : undefined
    }
    default: {
      const unexpected: never = specifier
      throw new Error(`Unexpected specifier ${JSON.stringify(unexpected)}`)
    }
  }
}

/**
 * Splits every `import {…} from` and `export {…} from` statement that names a moved export, so the
 * moved names come from the entry they live on now and everything else keeps its specifier.
 * Statements that name no moved export are left untouched.
 */
export function rewriteImports(
  code: string,
  filename: string,
  movedExports: MovedExports,
  options: RewriteOptions = {},
): RewriteResult | null {
  const {wrapDefaultExport} = options
  const {program} = parseSync(filename, code)
  const configOptions = options.findConfigOptions ? findConfigOptions(program) : []
  let s: MagicString | undefined
  const rewritten: RewrittenImport[] = []
  let wrapped = false

  for (const node of program.body) {
    if (node.type === 'ExportDefaultDeclaration' && wrapDefaultExport) {
      const {declaration} = node
      if (
        declaration.type === 'FunctionDeclaration' ||
        declaration.type === 'ClassDeclaration' ||
        declaration.type === 'TSInterfaceDeclaration'
      ) {
        continue
      }
      const local = '__sanityMovedExports_' + wrapDefaultExport.name
      s ??= new MagicString(code)
      s.prepend(
        `import {${wrapDefaultExport.name} as ${local}} from ${JSON.stringify(wrapDefaultExport.from)};\n`,
      )
      s.appendLeft(declaration.start, `${local}(`)
      s.appendRight(declaration.end, ')')
      wrapped = true
      continue
    }
    if (node.type !== 'ImportDeclaration' && node.type !== 'ExportNamedDeclaration') continue
    if (!node.source) continue
    const from = node.source.value
    const moved = movedExports.get(from)
    if (!moved) continue
    const keyword = node.type === 'ImportDeclaration' ? 'import' : 'export'
    if ((node.type === 'ImportDeclaration' ? node.importKind : node.exportKind) === 'type') continue

    const kept: Specifier[] = []
    const byTarget = new Map<string, Specifier[]>()
    for (const specifier of node.specifiers) {
      const name = movedName(specifier, moved)
      if (name === undefined) {
        kept.push(specifier)
        continue
      }
      const to = moved.get(name)!
      byTarget.set(to, [...(byTarget.get(to) ?? []), specifier])
      rewritten.push({name, from, to})
    }
    if (byTarget.size === 0) continue

    const text = (specifier: Specifier) => code.slice(specifier.start, specifier.end)
    const statements: string[] = []
    if (kept.length > 0) {
      const unbraced = kept.filter(
        (specifier) => specifier.type !== 'ImportSpecifier' && specifier.type !== 'ExportSpecifier',
      )
      const braced = kept.filter(
        (specifier) => specifier.type === 'ImportSpecifier' || specifier.type === 'ExportSpecifier',
      )
      const clause = [
        ...unbraced.map(text),
        ...(braced.length > 0 ? [`{${braced.map(text).join(', ')}}`] : []),
      ]
      statements.push(`${keyword} ${clause.join(', ')} from ${JSON.stringify(from)}`)
    }
    for (const [to, specifiers] of byTarget) {
      statements.push(`${keyword} {${specifiers.map(text).join(', ')}} from ${JSON.stringify(to)}`)
    }

    s ??= new MagicString(code)
    s.overwrite(node.start, node.end, `${statements.join('; ')};`)
  }

  if (!s && configOptions.length === 0) return null
  return {
    code: s ? s.toString() : null,
    map: s ? s.generateMap({hires: 'boundary', source: filename}) : null,
    rewritten,
    wrapped,
    configOptions,
  }
}
