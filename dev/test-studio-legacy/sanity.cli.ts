import {vanillaExtractPlugin} from '@sanity/vanilla-extract-vite-plugin'
import {defineCliConfig} from 'sanity/cli'
import {mergeConfig} from 'vite'

import {legacyStudioAliases} from './legacyStudioAliases'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ppsg7ml5'
const dataset = process.env.SANITY_STUDIO_DATASET || 'plugins'
// No fallback app ID, so `sanity deploy` here can't replace the test studio's deployment
const appId = process.env.SANITY_STUDIO_APP_ID || 'qmufswzgejfozxy5unepb5na'
const schemaExtractionExternals = ['lexorank', 'm3u8-parser', 'video.js', 'yup']

// The CLI that ships with this studio's `sanity` runs Vite 7 (Rollup) and compiles React Compiler
// through Babel, so test-studio's Vite DevTools, Rolldown-based React profiling and React Compiler
// are left out. Installing `babel-plugin-react-compiler` would bind it as an optional peer of the
// other studios' `sanity` and `@vitejs/plugin-react` too.
export default defineCliConfig({
  api: {projectId, dataset},
  // test-studio serves on the default 3333, so both can run at once
  server: {port: 3334},
  deployment: {appId, autoUpdates: true},
  typegen: {formatGeneratedCode: false},
  vite(viteConfig) {
    return mergeConfig(viteConfig, {
      plugins: [vanillaExtractPlugin()],
      // `@sanity/themer` resolves to its source here, so its `*.module.css` files are compiled by
      // Vite rather than by the plugin's build (`@tsdown/css`, Lightning CSS). Compiling them with
      // Lightning CSS here too keeps the two alike: it scopes `view-transition-class`es,
      // `container-name`s and `@keyframes` along with the classes, where PostCSS modules would
      // leave the first two global, and with the pattern of the plugin's `tsdown.config.ts`
      // (`generateScopedName`, hashing each stylesheet's content) the studio renders the very names
      // the build ships. The CLI's own `lightningcss.exclude` (`Features.LightDark`) survives the merge.
      css: {
        transformer: 'lightningcss',
        lightningcss: {cssModules: {pattern: '[content-hash]_[local]'}},
      },
      // An alias rather than a `resolveId` plugin: the dep optimizer applies aliases but not
      // plugins, and serving one copy optimized and another raw breaks on CJS dependencies.
      resolve: {alias: legacyStudioAliases},
      // Schema extraction loads the studio config through Vite SSR. Keep a few CJS/browser-only
      // packages external so Node handles their interop instead of the module runner.
      ssr: {external: schemaExtractionExternals},
    })
  },
})
