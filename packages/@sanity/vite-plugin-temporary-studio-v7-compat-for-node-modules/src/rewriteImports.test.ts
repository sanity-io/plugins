import {describe, expect, test} from 'vitest'

import type {MovedExports} from './movedExports'
import {applyEdits, findMovedImports} from './rewriteImports'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
const BASE = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
const STRUCTURE = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

const movedExports: MovedExports = new Map([
  [
    'sanity',
    new Map([
      ['Preview', {movedTo: LAZY}],
      ['useEditState', {movedTo: LAZY}],
      ['createHookFromObservableFactory', {movedTo: BASE}],
      ['isKeySegment', {movedTo: '@sanity/types'}],
      ['useTranslation', {movedTo: 'sanity/i18n'}],
    ]),
  ],
  [
    'sanity/structure',
    new Map([
      ['useDocumentPane', {movedTo: STRUCTURE}],
      ['PaneRouterContext', {movedTo: 'sanity/_singletons'}],
    ]),
  ],
  ['sanity/router', new Map([['RouterContext', {movedTo: 'sanity/_singletons'}]])],
  [
    'sanity/desk',
    new Map([
      ['deskTool', {movedTo: 'sanity/structure', name: 'structureTool'}],
      ['useDeskTool', {movedTo: STRUCTURE, name: 'useStructureTool'}],
      ['ListBuilder', {movedTo: 'sanity/structure'}],
    ]),
  ],
])

function rewrite(code: string, filename = 'plugin.js'): string | null {
  const found = findMovedImports(code, filename, movedExports)
  return found && applyEdits(code, found.edits)
}

describe('rewriteImports', () => {
  test('moves only the moved names, grouped by their new entry', () => {
    expect(
      rewrite(
        `import {defineType, Preview, useEditState as useEdit, isKeySegment, useTranslation} from 'sanity'`,
      ),
    ).toMatchInlineSnapshot(
      `"import {defineType} from "sanity"; import {Preview, useEditState as useEdit} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy"; import {isKeySegment} from "@sanity/types"; import {useTranslation} from "sanity/i18n";"`,
    )
  })

  test('drops the original import when every name moved', () => {
    expect(rewrite(`import {createHookFromObservableFactory} from "sanity";\nexport const a = 1`))
      .toMatchInlineSnapshot(`
      "import {createHookFromObservableFactory} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver";
      export const a = 1"
    `)
  })

  test('rewrites other source entries', () => {
    expect(
      rewrite(`import {useDocumentPane, structureTool} from 'sanity/structure'`),
    ).toMatchInlineSnapshot(
      `"import {structureTool} from "sanity/structure"; import {useDocumentPane} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure";"`,
    )
  })

  test('rewrites names moved to a public entry', () => {
    expect(
      rewrite(
        `import {PaneRouterContext, structureTool} from 'sanity/structure'\nimport {RouterContext} from 'sanity/router'`,
      ),
    ).toMatchInlineSnapshot(`
      "import {structureTool} from "sanity/structure"; import {PaneRouterContext} from "sanity/_singletons";
      import {RouterContext} from "sanity/_singletons";"
    `)
  })

  test('rewrites re-exports', () => {
    expect(
      rewrite(`export {Preview as SanityPreview, defineType} from 'sanity'`),
    ).toMatchInlineSnapshot(
      `"export {defineType} from "sanity"; export {Preview as SanityPreview} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";"`,
    )
  })

  test('aliases names v7 renamed, keeping the local name', () => {
    expect(
      rewrite(
        `import {deskTool, useDeskTool as useTool, ListBuilder} from 'sanity/desk'\nexport {deskTool as legacyTool, deskTool} from 'sanity/desk'`,
      ),
    ).toMatchInlineSnapshot(`
      "import {structureTool as deskTool, ListBuilder} from "sanity/structure"; import {useStructureTool as useTool} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure";
      export {structureTool as legacyTool, structureTool as deskTool} from "sanity/structure";"
    `)
  })

  test('keeps default and namespace bindings on the original entry', () => {
    expect(rewrite(`import sanity, {Preview} from 'sanity'`)).toMatchInlineSnapshot(
      `"import sanity from "sanity"; import {Preview} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";"`,
    )
  })

  test('parses TypeScript and JSX', () => {
    expect(
      rewrite(
        `import {type SanityDocument, Preview} from 'sanity'\nexport const C = (p: {d: SanityDocument}) => <Preview value={p.d} />`,
        'component.tsx',
      ),
    ).toMatchInlineSnapshot(`
      "import {type SanityDocument} from "sanity"; import {Preview} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";
      export const C = (p: {d: SanityDocument}) => <Preview value={p.d} />"
    `)
  })

  test.each([
    ['names nothing that moved', `import {defineType} from 'sanity'`],
    ['imports from another package', `import {Preview} from 'some-plugin'`],
    ['is a type-only import', `import type {Preview} from 'sanity'`],
    ['is a type-only re-export', `export type {Preview} from 'sanity'`],
    ['is a namespace import', `import * as sanity from 'sanity'\nsanity.Preview`],
    ['is a star re-export', `export * from 'sanity'`],
    ['is a dynamic import', `const {Preview} = await import('sanity')`],
    ['is a require call', `const {Preview} = require('sanity')`],
  ])('leaves a statement alone that %s', (_, code) => {
    expect(rewrite(code)).toBeNull()
  })

  test('keeps the line count of a statement it splits', () => {
    const code = `import {\n  defineType,\n  Preview,\n} from 'sanity'\nexport const a = 1`
    const rewritten = rewrite(code)!
    expect(rewritten.split('\n')).toHaveLength(code.split('\n').length)
    expect(rewritten.split('\n').at(-1)).toBe('export const a = 1')
  })

  test('reports every rewritten name', () => {
    expect(
      findMovedImports(`import {Preview, isKeySegment} from 'sanity'`, 'plugin.js', movedExports)
        ?.rewritten,
    ).toEqual([
      {
        statement: 'import',
        name: 'Preview',
        from: 'sanity',
        to: LAZY,
        specifier: 'Preview',
        replacement: 'Preview',
        start: 8,
      },
      {
        statement: 'import',
        name: 'isKeySegment',
        from: 'sanity',
        to: '@sanity/types',
        specifier: 'isKeySegment',
        replacement: 'isKeySegment',
        start: 17,
      },
    ])
    expect(
      findMovedImports(`import {deskTool as desk} from 'sanity/desk'`, 'plugin.js', movedExports)
        ?.rewritten,
    ).toEqual([
      {
        statement: 'import',
        name: 'deskTool',
        from: 'sanity/desk',
        to: 'sanity/structure',
        renamed: 'structureTool',
        specifier: 'deskTool as desk',
        replacement: 'structureTool as desk',
        start: 8,
      },
    ])
  })
})
