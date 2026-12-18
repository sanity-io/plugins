import {fileURLToPath} from 'node:url'

import {expect, test} from 'vitest'
import {getPackageExportsManifest} from 'vitest-package-exports'

test('package exports', {timeout: 30_000}, async () => {
  const manifest = await getPackageExportsManifest({
    importMode: 'dist',
    cwd: fileURLToPath(import.meta.url),
  })

  expect(manifest.exports).toMatchInlineSnapshot(`
    {
      ".": {
        "fieldLevelExperiments": "function",
        "fieldLevelPersonalization": "function",
        "flattenSchemaType": "function",
      },
      "./confidence": {
        "fieldLevelExperiments": "function",
      },
      "./growthbook": {
        "fieldLevelExperiments": "function",
      },
      "./launchDarkly": {
        "fieldLevelExperiments": "function",
      },
    }
  `)
})
