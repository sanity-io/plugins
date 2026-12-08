import {describe, expect, test} from 'vitest'

import {standIns} from './compat'
import type {MovedExports} from './movedExports'
import {findMovedImports} from './rewriteImports'
import {isUserCode, userCodeError} from './userCode'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

describe('isUserCode', () => {
  test.each([
    ['a file of the studio', '/studio/src/schemaTypes/post.ts'],
    ['a file with a query', '/studio/sanity.config.ts?v=1a2b3c'],
    [
      'a workspace package, which Vite resolves out of node_modules',
      '/repo/packages/ui/src/index.ts',
    ],
  ])('is true for %s', (_, id) => {
    expect(isUserCode(id)).toBe(true)
  })

  test.each([
    ['an installed package', '/studio/node_modules/sanity-plugin-media/dist/index.js'],
    [
      'a package in the pnpm store',
      '/repo/node_modules/.pnpm/sanity-plugin-media@4.0.0_sanity@7.0.0/node_modules/sanity-plugin-media/dist/index.js',
    ],
    ['a pre-bundled dependency', '/studio/node_modules/.vite/deps/sanity-plugin-media.js?v=1a2b3c'],
    ['a virtual module', '\0virtual:sanity-entry'],
    ['an unresolved virtual id', 'virtual:sanity-moved-exports/document-status-indicator'],
  ])('is false for %s', (_, id) => {
    expect(isUserCode(id)).toBe(false)
  })
})

describe('userCodeError', () => {
  const movedExports: MovedExports = new Map([
    [
      'sanity',
      new Map([['Preview', LAZY], ['useTranslation', 'sanity/i18n'], ...standIns.get('sanity')!]),
    ],
  ])

  test('names each import, where it is and what to import instead', () => {
    const code = `import {defineType, useTranslation} from 'sanity'\nimport {\n  Preview,\n  DocumentStatusIndicator,\n} from 'sanity'\nexport {Preview as SanityPreview} from 'sanity'\n`
    const found = findMovedImports(code, '/studio/src/PostPreview.tsx', movedExports)!
    expect(userCodeError('/studio', '/studio/src/PostPreview.tsx', code, found.rewritten))
      .toMatchInlineSnapshot(`
        "Update these imports in src/PostPreview.tsx: Sanity Studio v7 moved the exports they name.
          src/PostPreview.tsx:1:21  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'
          src/PostPreview.tsx:3:3  import {Preview} from 'sanity'  ->  import {Preview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
          src/PostPreview.tsx:4:3  import {DocumentStatusIndicator} from 'sanity'  ->  removed in v7, use \`DocumentVersionsStatusIndicator\` from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy', which takes every version of the document in one \`documentVersions\` array
          src/PostPreview.tsx:6:9  export {Preview} from 'sanity'  ->  export {Preview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
        Import from the internals \`/lazy\` and \`/structure\` entries only in lazily loaded code.
        @sanity/vite-plugin-moved-exports only rewrites these imports in installed dependencies, which you cannot change. See https://www.sanity.io/docs/help/v6-to-v7"
      `)
  })
})
