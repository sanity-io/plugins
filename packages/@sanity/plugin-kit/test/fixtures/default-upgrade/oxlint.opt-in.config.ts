import {defineConfig} from 'oxlint'

import sanityPluginKitOxlint from '../../../src/oxlint.ts'

export default defineConfig({
  extends: [sanityPluginKitOxlint],
  rules: {
    'plugin-kit/studio-v7-exports': 'error',
    'plugin-kit/sanity-ui-dependency': 'error',
    'plugin-kit/sanity-ui-styles': 'error',
  },
})
