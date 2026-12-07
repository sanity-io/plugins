import {readFileSync} from 'node:fs'
import path from 'node:path'

import type {Alias} from 'vite'

interface ThirdPartyPlugin {
  aliased: boolean
  packageName: string
  dir: string
  entry: string
}

const root = path.resolve(import.meta.dirname, '../..')
const plugins: ThirdPartyPlugin[] = JSON.parse(
  readFileSync(path.join(root, 'dev/third-party-harness/plugins.json'), 'utf8'),
)

const escapeRegExp = (value: string) => value.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * SAPP-5002 rehearsal: imported third-party plugins are consumed from source, so when one imports
 * a companion package from its own upstream repo (`aliased` in plugins.json: a companion, or a
 * `workspace:` dependency upstream), resolve that to the imported source entry instead of an
 * unbuilt `dist`. Listed plugins that others depend on through npm are installed from npm.
 */
export const thirdPartyAliases: Alias[] = plugins
  .filter((plugin) => plugin.aliased)
  .map((plugin) => ({
    find: new RegExp(`^${escapeRegExp(plugin.packageName)}$`),
    replacement: path.join(root, plugin.dir, plugin.entry),
  }))

/**
 * The imported plugins' dependency holders install these too (for type checking), as a different
 * peer variant; the studio must still run exactly one copy of each.
 */
export const thirdPartyDedupe = [
  'sanity',
  'react',
  'react-dom',
  'styled-components',
  '@sanity/types',
  '@sanity/util',
  '@sanity/schema',
  '@sanity/mutator',
  'groq',
]
