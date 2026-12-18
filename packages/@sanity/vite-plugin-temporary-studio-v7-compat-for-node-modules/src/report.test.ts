import {expect, test} from 'vitest'

import {Reporter} from './report'
import type {RewrittenImport} from './rewriteImports'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

const move = (name: string, to: string): RewrittenImport => ({
  statement: 'import',
  name,
  from: 'sanity',
  to,
  specifier: name,
  replacement: name,
  start: 0,
})

test('prints one summary per pass, grouped by package, and each rewrite once', () => {
  const lines: string[] = []
  const reporter = new Reporter(false, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/node_modules/.pnpm/a/node_modules/@sanity/assist/dist/index.js', [
    move('useEditState', LAZY),
    move('isKeySegment', '@sanity/types'),
  ])
  reporter.record('/studio/node_modules/sanity-plugin-media/dist/index.js', [move('Preview', LAZY)])
  reporter.flush()
  // The same file again in the next pass, such as the client build after SSR
  reporter.record('/studio/node_modules/sanity-plugin-media/dist/index.js', [move('Preview', LAZY)])
  reporter.flush()

  expect(lines).toMatchInlineSnapshot(`
    [
      "[@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules] Rewrote 3 imports inside node_modules of exports that Studio v7 moved, until these packages support v7:
      @sanity/assist: isKeySegment, useEditState
      sanity-plugin-media: Preview
    The internals \`/lazy\` and \`/structure\` entries are meant for lazily loaded code only.",
    ]
  `)
})

test('names the stand-ins for removed exports and what they do', () => {
  const lines: string[] = []
  const reporter = new Reporter(false, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/node_modules/sanity-plugin-netlify/dist/index.js', [
    move('useSource', 'virtual:temporary-studio-v7-compat/use-source'),
    move('useColorScheme', 'virtual:temporary-studio-v7-compat/use-color-scheme'),
    move('useTranslation', 'sanity/i18n'),
  ])
  reporter.flush()

  expect(lines).toMatchInlineSnapshot(`
    [
      "[@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules] Rewrote 3 imports inside node_modules of exports that Studio v7 moved or removed, until these packages support v7:
      sanity-plugin-netlify: useColorScheme (stand-in), useSource (stand-in), useTranslation
    \`useColorScheme\` was removed in v7; its stand-in returns \`{scheme: useColorSchemeValue(), setScheme: false}\`: v7 has no public way to change the scheme.
    \`useSource\` was removed in v7; its stand-in returns \`useWorkspace()\`: each v7 workspace is a single source.",
    ]
  `)
})

test('lists every rewrite in debug mode', () => {
  const lines: string[] = []
  const reporter = new Reporter(true, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/node_modules/sanity-plugin-i18n/index.js', [
    move('useTranslation', 'sanity/i18n'),
    {...move('deskTool', 'sanity/structure'), from: 'sanity/desk', renamed: 'structureTool'},
  ])
  reporter.flush()
  expect(lines.slice(0, 2)).toEqual([
    "[@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules] node_modules/sanity-plugin-i18n/index.js: useTranslation 'sanity' -> 'sanity/i18n'",
    "[@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules] node_modules/sanity-plugin-i18n/index.js: deskTool 'sanity/desk' -> structureTool 'sanity/structure'",
  ])
  expect(lines).toHaveLength(3)
})
