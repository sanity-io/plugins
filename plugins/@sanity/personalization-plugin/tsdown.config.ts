import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  entry: ['./src/index.ts', './src/launchDarkly/index.ts', './src/growthbook/index.ts'],
  reactCompiler: {transform: 'oxc'},
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
