import {fileURLToPath} from 'node:url'

import {defineConfig} from 'vitest/config'

import {legacyStudioAliases} from './legacyStudioAliases'

export default defineConfig({
  resolve: {alias: legacyStudioAliases},
  test: {
    root: fileURLToPath(new URL('.', import.meta.url)),
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    // Node, not Vite, resolves the imports of externalized dependencies, so the aliases only
    // reach their `@sanity/schema` and `@sanity/types` imports when Vite processes them
    server: {deps: {inline: ['@portabletext/block-tools', '@portabletext/sanity-bridge']}},
  },
})
