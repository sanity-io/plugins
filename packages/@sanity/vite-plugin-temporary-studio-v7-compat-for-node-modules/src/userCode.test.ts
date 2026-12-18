import {mkdirSync, mkdtempSync, realpathSync, symlinkSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join} from 'node:path'

import {describe, expect, test} from 'vitest'

import type {MovedExport, MovedExports} from './movedExports'
import {findMovedImports} from './rewriteImports'
import {originOf, userCodeError} from './userCode'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

function write(file: string) {
  mkdirSync(dirname(file), {recursive: true})
  writeFileSync(file, '')
}

describe('originOf', () => {
  // A monorepo whose studio has its own dependencies, some hoisted to the repository root, and a linked workspace package
  const repo = mkdtempSync(join(tmpdir(), 'studio-v7-compat-origin-'))
  const root = join(repo, 'apps/studio')
  for (const file of [
    'apps/studio/sanity.config.ts',
    'apps/studio/src/schemaTypes/post.ts',
    'apps/studio/node_modules/sanity-plugin-media/dist/index.js',
    'apps/studio/node_modules/.vite/deps/sanity-plugin-media.js',
    'node_modules/.pnpm/sanity-plugin-media@4.0.0_sanity@7.0.0/node_modules/sanity-plugin-media/dist/index.js',
    'packages/ui/src/index.ts',
    'node_modules/studio-in-node-modules/src/index.ts',
    'node_modules/studio-in-node-modules/node_modules/sanity-plugin-media/dist/index.js',
  ]) {
    write(join(repo, file))
  }
  mkdirSync(join(root, 'node_modules/@acme'), {recursive: true})
  symlinkSync(join(repo, 'packages/ui'), join(root, 'node_modules/@acme/ui'), 'dir')
  symlinkSync(root, join(repo, 'studio-link'), 'dir')
  const realRoot = realpathSync(root)

  test.each([
    ['a file of the studio', join(root, 'src/schemaTypes/post.ts')],
    ['a file with a query', join(root, 'sanity.config.ts?v=1a2b3c')],
    ['a file of the studio reached through a symlink', join(repo, 'studio-link/sanity.config.ts')],
    [
      'a workspace package, which Vite resolves out of node_modules',
      join(repo, 'packages/ui/src/index.ts'),
    ],
    [
      'a workspace package reached through its node_modules link, as with `preserveSymlinks`',
      join(root, 'node_modules/@acme/ui/src/index.ts'),
    ],
  ])('is the studio for %s', (_, id) => {
    expect(originOf(realRoot, id)).toBe('studio')
  })

  test.each([
    ['an installed package', join(root, 'node_modules/sanity-plugin-media/dist/index.js')],
    [
      'a package in the pnpm store, outside the studio',
      join(
        repo,
        'node_modules/.pnpm/sanity-plugin-media@4.0.0_sanity@7.0.0/node_modules/sanity-plugin-media/dist/index.js',
      ),
    ],
    [
      'a pre-bundled dependency',
      join(root, 'node_modules/.vite/deps/sanity-plugin-media.js?v=1a2b3c'),
    ],
  ])('is node_modules for %s', (_, id) => {
    expect(originOf(realRoot, id)).toBe('node_modules')
  })

  test('only counts the part of the path inside the studio', () => {
    const studio = realpathSync(join(repo, 'node_modules/studio-in-node-modules'))
    expect(originOf(studio, join(studio, 'src/index.ts'))).toBe('studio')
    expect(originOf(studio, join(studio, 'node_modules/sanity-plugin-media/dist/index.js'))).toBe(
      'node_modules',
    )
  })

  test.each([
    ['a virtual module', '\0virtual:sanity-entry'],
    ['an unresolved virtual id', 'virtual:sanity-entry'],
    ['an id that is not a file', join(root, 'src/generated-by-a-plugin.ts')],
  ])('is virtual for %s', (_, id) => {
    expect(originOf(realRoot, id)).toBe('virtual')
  })
})

describe('userCodeError', () => {
  const movedExports: MovedExports = new Map([
    [
      'sanity',
      new Map<string, MovedExport>([
        ['Preview', {movedTo: LAZY}],
        ['useTranslation', {movedTo: 'sanity/i18n'}],
        [
          'useSource',
          {
            movedTo: 'virtual:temporary-studio-v7-compat/use-source',
            removed: 'Removed in v7. Use `useWorkspace` from `sanity` instead.',
          },
        ],
      ]),
    ],
    ['sanity/desk', new Map([['deskTool', {movedTo: 'sanity/structure', name: 'structureTool'}]])],
  ])

  test('names each import, where it is and what to import instead', () => {
    const code = `import {defineType, useTranslation} from 'sanity'\nimport {\n  Preview as P,\n} from 'sanity'\nimport {deskTool} from 'sanity/desk'\nexport {Preview as SanityPreview} from 'sanity'\nexport {deskTool as desk} from 'sanity/desk'\n`
    const found = findMovedImports(code, '/studio/src/PostPreview.tsx', movedExports)!
    expect(userCodeError('/studio', '/studio/src/PostPreview.tsx', code, found.rewritten))
      .toMatchInlineSnapshot(`
        "Update these imports in src/PostPreview.tsx: Sanity Studio v7 moved the exports they name.
          src/PostPreview.tsx:1:21  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'
          src/PostPreview.tsx:3:3  import {Preview as P} from 'sanity'  ->  import {Preview as P} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
          src/PostPreview.tsx:5:9  import {deskTool} from 'sanity/desk'  ->  import {structureTool as deskTool} from 'sanity/structure'
          src/PostPreview.tsx:6:9  export {Preview as SanityPreview} from 'sanity'  ->  export {Preview as SanityPreview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
          src/PostPreview.tsx:7:9  export {deskTool as desk} from 'sanity/desk'  ->  export {structureTool as desk} from 'sanity/structure'
        Import from the internals \`/lazy\` and \`/structure\` entries only in lazily loaded code.
        @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules only rewrites imports inside node_modules, never the studio's own code. See https://www.sanity.io/docs/help/v6-to-v7"
      `)
  })

  test('says why v7 removed an export the studio imports, instead of pointing at the stand-in', () => {
    const code = `import {useSource, useTranslation} from 'sanity'\n`
    const found = findMovedImports(code, '/studio/src/Tool.tsx', movedExports)!
    expect(userCodeError('/studio', '/studio/src/Tool.tsx', code, found.rewritten))
      .toMatchInlineSnapshot(`
      "Update these imports in src/Tool.tsx: Sanity Studio v7 moved or removed the exports they name.
        src/Tool.tsx:1:9  import {useSource} from 'sanity'  ->  Removed in v7. Use \`useWorkspace\` from \`sanity\` instead.
        src/Tool.tsx:1:20  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'
      @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules only rewrites imports inside node_modules, never the studio's own code. See https://www.sanity.io/docs/help/v6-to-v7"
    `)
  })
})
