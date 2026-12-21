import {defineConfig} from '@sanity/tsdown-config'
import {Features} from 'lightningcss'
import type {UserConfig} from 'tsdown'

export default defineConfig({
  reactCompiler: {transform: 'oxc'},
  // Compiles the `*.module.css` files with Lightning CSS, through `@tsdown/css`, into
  // `dist/bundle.css`, published as the conditional `./bundle.css` export (`browser`/`style`
  // resolve to the stylesheet, `node`/`default` to a no-op shim). The entry gets the
  // self-referential `import '<package>/bundle.css'`, which is why the build lists it in
  // `package.json#sideEffects`
  css: {
    fileName: 'bundle.css',
    // Readable output keeps CSS diffs between published versions easy to review
    minify: false,
    modules: {
      // Hashing each stylesheet's content gives a release that changes a file's styles new class
      // names, so a page that loads the stylesheets of two releases can't style elements with the
      // wrong release's rules. The test studio compiles the same files with this pattern
      // (`dev/test-studio/sanity.cli.ts`), so it renders the names this build ships
      generateScopedName: '[content-hash]_[local]',
    },
    lightningcss: {
      // The `@sanity/browserslist-config` targets predate `light-dark()`, and Lightning CSS's
      // polyfill doesn't follow the computed `color-scheme`, so it ships as authored. See
      // https://github.com/parcel-bundler/lightningcss/issues/873
      exclude: Features.LightDark,
    },
  },
  // Moves CSS imports Rolldown leaves in content-hashed chunks into the entries, so only the
  // entries are side-effectful
  experimental: {hoistCssImportsToEntry: true},
  dts: {tsgo: {runExternalCode: true}},
}) satisfies Promise<UserConfig | UserConfig[]>
