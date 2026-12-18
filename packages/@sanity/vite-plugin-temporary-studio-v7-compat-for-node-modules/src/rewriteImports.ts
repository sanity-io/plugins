import {parseSync, type ESTree} from 'vite'

import type {MovedExport, MovedExports} from './movedExports'

export interface RewrittenImport {
  statement: 'import' | 'export'
  name: string
  from: string
  to: string
  /** The name it has in `to`, if v7 renamed it. */
  renamed?: string | undefined
  /** Why v7 removed it, if `to` is a stand-in. */
  removed?: string | undefined
  /** The specifier as the statement writes it, such as `Preview as P`. */
  specifier: string
  /** The specifier that replaces it, such as `structureTool as deskTool`. */
  replacement: string
  /** Offset of the imported name in the original code. */
  start: number
}

export interface Edit {
  start: number
  end: number
  text: string
}

export interface MovedImports {
  /** Replacements for each statement that names a moved export, in source order. */
  edits: Edit[]
  rewritten: RewrittenImport[]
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

/** The node naming what a specifier reads from the module it imports or re-exports from, if it is a moved value. */
function movedNode(
  specifier: Specifier,
  moved: Map<string, MovedExport>,
): ESTree.ModuleExportName | undefined {
  switch (specifier.type) {
    case 'ImportDefaultSpecifier':
    case 'ImportNamespaceSpecifier':
      return undefined
    case 'ImportSpecifier':
      if (specifier.importKind === 'type') return undefined
      return moved.has(nameOf(specifier.imported)) ? specifier.imported : undefined
    case 'ExportSpecifier':
      if (specifier.exportKind === 'type') return undefined
      return moved.has(nameOf(specifier.local)) ? specifier.local : undefined
    default: {
      const unexpected: never = specifier
      throw new Error(`Unexpected specifier ${JSON.stringify(unexpected)}`)
    }
  }
}

/**
 * Finds every `import {…} from` and `export {…} from` statement that names a moved export, and the
 * statements that replace it: the moved names come from the entry they live on now, aliased when v7
 * renamed them, and everything else keeps its specifier. A replacement keeps the line count of the
 * statement it replaces, so every other line stays where it was. Statements that name no moved
 * export are left untouched.
 */
export function findMovedImports(
  code: string,
  filename: string,
  movedExports: MovedExports,
): MovedImports | null {
  const {program} = parseSync(filename, code)
  const edits: Edit[] = []
  const rewritten: RewrittenImport[] = []

  for (const node of program.body) {
    if (node.type !== 'ImportDeclaration' && node.type !== 'ExportNamedDeclaration') continue
    if (!node.source) continue
    const from = node.source.value
    const moved = movedExports.get(from)
    if (!moved) continue
    const keyword = node.type === 'ImportDeclaration' ? 'import' : 'export'
    if ((node.type === 'ImportDeclaration' ? node.importKind : node.exportKind) === 'type') continue

    const text = (span: {start: number; end: number}) => code.slice(span.start, span.end)
    const kept: Specifier[] = []
    const byTarget = new Map<string, string[]>()
    for (const specifier of node.specifiers) {
      const imported = movedNode(specifier, moved)
      if (!imported) {
        kept.push(specifier)
        continue
      }
      const name = nameOf(imported)
      const {movedTo: to, name: renamed, removed} = moved.get(name)!
      // `import {deskTool}` becomes `import {structureTool as deskTool}`, and likewise for re-exports
      const alias = specifier.type === 'ExportSpecifier' ? specifier.exported : specifier.local
      const replacement = renamed ? `${renamed} as ${text(alias)}` : text(specifier)
      const moves = byTarget.get(to) ?? []
      moves.push(replacement)
      byTarget.set(to, moves)
      rewritten.push({
        statement: keyword,
        name,
        from,
        to,
        renamed,
        removed,
        specifier: text(specifier),
        replacement,
        start: imported.start,
      })
    }
    if (byTarget.size === 0) continue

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
    for (const [to, moves] of byTarget) {
      statements.push(`${keyword} {${moves.join(', ')}} from ${JSON.stringify(to)}`)
    }
    const lines = code.slice(node.start, node.end).split('\n').length - 1
    edits.push({
      start: node.start,
      end: node.end,
      text: `${statements.join('; ')};${'\n'.repeat(lines)}`,
    })
  }

  return edits.length > 0 ? {edits, rewritten} : null
}

export function applyEdits(code: string, edits: readonly Edit[]): string {
  let result = ''
  let offset = 0
  for (const {start, end, text} of edits) {
    result += code.slice(offset, start) + text
    offset = end
  }
  return result + code.slice(offset)
}
