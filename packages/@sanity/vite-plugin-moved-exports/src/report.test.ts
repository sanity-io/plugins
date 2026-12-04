import {expect, test} from 'vitest'

import {Reporter} from './report'

const LAZY = 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

test('prints one summary per pass, grouped by package, and each rewrite once', () => {
  const lines: string[] = []
  const reporter = new Reporter(false, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/node_modules/.pnpm/a/node_modules/@sanity/assist/dist/index.js', [
    {name: 'useEditState', from: 'sanity', to: LAZY},
    {name: 'isKeySegment', from: 'sanity', to: '@sanity/types'},
  ])
  reporter.record('/studio/node_modules/sanity-plugin-media/dist/index.js', [
    {name: 'Preview', from: 'sanity', to: LAZY},
  ])
  reporter.record('/studio/src/Input.tsx', [{name: 'Preview', from: 'sanity', to: LAZY}])
  reporter.flush()
  // The same file again in the next pass, such as the client build after SSR
  reporter.record('/studio/node_modules/sanity-plugin-media/dist/index.js', [
    {name: 'Preview', from: 'sanity', to: LAZY},
  ])
  reporter.flush()

  expect(lines).toMatchInlineSnapshot(`
    [
      "[sanity/moved-exports] Rewrote 4 imports of exports that Studio v7 moved, until these packages update them:
      @sanity/assist: isKeySegment, useEditState
      sanity-plugin-media: Preview
      src/Input.tsx: Preview
    The internals \`/lazy\` and \`/structure\` entries are meant for lazily loaded code only.",
    ]
  `)
})

test('lists every rewrite in debug mode', () => {
  const lines: string[] = []
  const reporter = new Reporter(true, (message) => lines.push(message))
  reporter.setRoot('/studio')
  reporter.record('/studio/src/Input.tsx', [
    {name: 'useTranslation', from: 'sanity', to: 'sanity/i18n'},
  ])
  reporter.flush()
  expect(lines[0]).toBe(
    "[sanity/moved-exports] src/Input.tsx: useTranslation 'sanity' -> 'sanity/i18n'",
  )
  expect(lines).toHaveLength(2)
})

test('lists the config options the bridge handles next to the rewrites', () => {
  const lines: string[] = []
  const reporter = new Reporter(false, (message) => lines.push(message))
  reporter.setRoot('/config-studio')
  reporter.record(
    '/config-studio/sanity.config.ts',
    [],
    ['reactActivityMode', 'scheduledPublishing'],
  )
  reporter.flush()
  expect(lines).toMatchInlineSnapshot(`
    [
      "[sanity/moved-exports] The studio config is bridged where it sets options v7 changed:
      sanity.config.ts: \`beta.reactActivityMode\` is passed on as \`reactActivityMode\`, where v7 reads it.
      sanity.config.ts: \`scheduledPublishing\` has no effect: Studio v7 no longer includes scheduled publishing. Add \`scheduledPublishing()\` from \`@sanity/scheduled-publishing\` to \`plugins\` to keep it.",
    ]
  `)
})
