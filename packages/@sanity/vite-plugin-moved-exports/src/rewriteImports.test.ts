import {describe, expect, test} from 'vitest'

import type {MovedExports} from './movedExports'
import {rewriteImports} from './rewriteImports'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
const BASE = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
const STRUCTURE = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

const movedExports: MovedExports = new Map([
  [
    'sanity',
    new Map([
      ['Preview', LAZY],
      ['useEditState', LAZY],
      ['createHookFromObservableFactory', BASE],
      ['isKeySegment', '@sanity/types'],
      ['useTranslation', 'sanity/i18n'],
    ]),
  ],
  [
    'sanity/structure',
    new Map([
      ['useDocumentPane', STRUCTURE],
      ['PaneRouterContext', 'sanity/_singletons'],
    ]),
  ],
  ['sanity/router', new Map([['RouterContext', 'sanity/_singletons']])],
])

const rewrite = (code: string, filename = 'plugin.js') =>
  rewriteImports(code, filename, movedExports)?.code ?? null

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

  test('wraps the default export when asked', () => {
    expect(
      rewriteImports(
        `import {defineConfig, Preview} from 'sanity'\nexport default defineConfig({name: 'default'})`,
        'sanity.config.ts',
        movedExports,
        {wrapDefaultExport: {name: 'bridgeConfig', from: 'virtual:bridge'}},
      )?.code,
    ).toMatchInlineSnapshot(`
      "import {bridgeConfig as __sanityMovedExports_bridgeConfig} from "virtual:bridge";
      import {defineConfig} from "sanity"; import {Preview} from "sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy";
      export default __sanityMovedExports_bridgeConfig(defineConfig({name: 'default'}))"
    `)
  })

  test('reports every rewritten name', () => {
    expect(
      rewriteImports(`import {Preview, isKeySegment} from 'sanity'`, 'plugin.js', movedExports)
        ?.rewritten,
    ).toEqual([
      {name: 'Preview', from: 'sanity', to: LAZY},
      {name: 'isKeySegment', from: 'sanity', to: '@sanity/types'},
    ])
  })
})
