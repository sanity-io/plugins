import {fileURLToPath} from 'node:url'

import {expect, test} from 'vitest'
import {getPackageExportsManifest} from 'vitest-package-exports'

import {scheduledPublishing} from './index'

test('package exports', {timeout: 30_000}, async () => {
  const manifest = await getPackageExportsManifest({
    importMode: 'dist',
    cwd: fileURLToPath(import.meta.url),
  })

  expect(manifest.exports).toMatchInlineSnapshot(`
    {
      ".": {
        "ScheduleAction": "function",
        "ScheduledBadge": "function",
        "scheduledPublishing": "function",
      },
      "./bundle.css": {},
    }
  `)
})

// Studio core detects the plugin by this exact name: v6 leaves out its built-in scheduled
// publishing when it is installed, and the `Workspace Features Observed` telemetry reports it
test('registers as @sanity/scheduled-publishing', () => {
  expect(scheduledPublishing().name).toBe('@sanity/scheduled-publishing')
  expect(scheduledPublishing({inputDateTimeFormat: 'MM/dd/yyyy'}).name).toBe(
    '@sanity/scheduled-publishing',
  )
})
