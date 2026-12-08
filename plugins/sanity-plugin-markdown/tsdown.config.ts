import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  entry: {
    index: './src/index.ts',
    next: './src/indexNext.ts',
  },
  styledComponents: true,
  reactCompiler: {transform: 'oxc'},
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
