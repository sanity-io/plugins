import {expect, test} from 'vitest'

import {Reporter} from './report'
import type {RewrittenImport} from './rewriteImports'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

const move = (name: string, to: string): RewrittenImport => ({
  statement: 'import',
  name,
  from: 'sanity',
  to,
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
  reporter.record('\0virtual:generated', [move('Preview', LAZY)])
  reporter.flush()
  // The same file again in the next pass, such as the client build after SSR
  reporter.record('/studio/node_modules/sanity-plugin-media/dist/index.js', [move('Preview', LAZY)])
  reporter.flush()

  expect(lines).toMatchInlineSnapshot(`
    [
      "[sanity/moved-exports] Rewrote 4 imports of exports that Studio v7 moved, until these packages update them:
      @sanity/assist: isKeySegment, useEditState
      sanity-plugin-media: Preview
      virtual:generated: Preview
    The internals \`/lazy\` and \`/structure\` entries are meant for lazily loaded code only.",
    ]
  `)
})

test('lists every rewrite in debug mode', () => {
  const lines: string[] = []
  const reporter = new Reporter(true, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/node_modules/sanity-plugin-i18n/index.js', [
    move('useTranslation', 'sanity/i18n'),
  ])
  reporter.flush()
  expect(lines[0]).toBe(
    "[sanity/moved-exports] node_modules/sanity-plugin-i18n/index.js: useTranslation 'sanity' -> 'sanity/i18n'",
  )
  expect(lines).toHaveLength(2)
})
