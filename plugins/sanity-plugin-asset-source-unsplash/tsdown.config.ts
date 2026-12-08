import {defineConfig} from '@sanity/tsdown-config'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  styledComponents: true,
  reactCompiler: {transform: 'oxc'},
  // `react-photo-album` exports its stylesheets as bare `.css` files, with no `node` condition,
  // so an entry that imports them throws in plain Node. Bundling them puts them in
  // `dist/bundle.css` instead, behind the conditional `./bundle.css` export the `css` option sets
  // up (`browser`/`style` resolve to the stylesheet, `node`/`default` to a no-op shim)
  deps: {alwaysBundle: [/^react-photo-album\/.+\.css$/]},
  css: {
    fileName: 'bundle.css',
    // Readable output keeps CSS diffs between published versions easy to review
    minify: false,
    // Ships the stylesheet as `react-photo-album` authored it, as the consuming bundler received
    // it before
    target: false,
  },
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
}) satisfies Promise<UserConfig | UserConfig[]>
