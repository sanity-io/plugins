import {fileURLToPath} from 'node:url'

import {defineConfig} from 'vitest/config'

import {legacyStudioAliases} from './legacyStudioAliases'

export default defineConfig({
  resolve: {alias: legacyStudioAliases},
  test: {
    root: fileURLToPath(new URL('.', import.meta.url)),
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
  },
})
