import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

import pkg from './package.json' with {type: 'json'}

export default defineConfig({
  entry: ['./src/_exports/index.ts'],
  styledComponents: true,
  reactCompiler: {transform: 'oxc'},
  define: {__PKG_VERSION__: JSON.stringify(pkg.version)},
  // `@videojs/react` exports its skins as bare `.css` files, with no `node` condition, so an
  // entry that imports them throws in plain Node. Bundling them puts them in `dist/bundle.css`
  // instead, behind the conditional `./bundle.css` export the `css` option sets up
  // (`browser`/`style` resolve to the stylesheet, `node`/`default` to a no-op shim)
  deps: {alwaysBundle: [/^@videojs\/react\/.+\.css$/]},
  css: {
    fileName: 'bundle.css',
    // Readable output keeps CSS diffs between published versions easy to review
    minify: false,
    // Ships the skins as video.js authored them, as the consuming bundler received them before.
    // Lowering them for the `@sanity/browserslist-config` targets would swap their `light-dark()`
    // for Lightning CSS's polyfill, which doesn't follow the computed `color-scheme`, see
    // https://github.com/parcel-bundler/lightningcss/issues/873
    target: false,
  },
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
