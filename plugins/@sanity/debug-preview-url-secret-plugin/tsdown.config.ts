import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

// The plugin's tsdown and the copy nested under @sanity/tsdown-config are different
// peer instances, so an inferred export type names UserConfig from a non-portable path.
const config: Promise<UserConfig | UserConfig[]> = defineConfig({
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
})

export default config
