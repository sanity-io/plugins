import {createRequire} from 'node:module'

import {defineCliConfig} from 'sanity/cli'
import {mergeConfig, type UserConfig} from 'vite'

import {legacyStudioAliases} from './legacyStudioAliases'

const require = createRequire(import.meta.url)

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ppsg7ml5'
const dataset = process.env.SANITY_STUDIO_DATASET || 'plugins'
const appId = process.env.SANITY_STUDIO_APP_ID || 'qmufswzgejfozxy5unepb5na'
const schemaExtractionExternals = ['lexorank', 'm3u8-parser', 'video.js', 'yup']
// Enable React production profiling on Vercel preview and production deployments
// (`VERCEL_ENV=development` is left alone).
const reactProductionProfiling =
  process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_ENV === 'production'

export default defineCliConfig({
  api: {projectId, dataset},
  // test-studio serves on the default 3333, so both can run at once
  server: {port: 3334},
  deployment: {
    appId,
    // Auto-updates vendor builds hardcode `react-dom-client.production.js`, which bypasses
    // the `react-dom/client` → `react-dom/profiling` alias below. Disable when profiling so
    // the alias can take effect; keep enabled for non-Vercel sanity deploys.
    autoUpdates: !reactProductionProfiling,
  },
  reactCompiler: {transform: 'oxc'},
  typegen: {formatGeneratedCode: false},
  // Bundle studio deps in `sanity dev` (required for Structure with client/eventsource alignment).
  unstable_bundledDev: true,
  vite(viteConfig, {command}): UserConfig {
    let nextConfig = mergeConfig(viteConfig, {
      // Workspace plugins resolve to their source here, so their `*.module.css` files are compiled
      // by Vite. Lightning CSS with the pattern of the plugins' `tsdown.config.ts` renders the very
      // class names the builds ship, like `dev/test-studio/sanity.cli.ts` does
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
    } satisfies UserConfig)

    // Support React production profiling on Vercel preview/production builds
    if (reactProductionProfiling && command === 'build') {
      nextConfig = mergeConfig(nextConfig, {
        // Aliasing to react-dom/profiling is necessary in the production build, otherwise React
        // can't run the profiler on the deployed studio
        resolve: {alias: {'react-dom/client': require.resolve('react-dom/profiling')}},
        build: {
          // Enable production source maps to more easily debug deployed Vercel studios
          sourcemap: true,
          rolldownOptions: {
            output: {
              // Disabling `mangle` (while keeping compression and whitespace removal) ensures that
              // the React DevTools components inspector has readable component names.
              // This overrides the `build.minify: 'oxc'` default set by `sanity build`, replacing
              // `esbuild: {minifyIdentifiers: false}` which the rolldown-powered Vite silently ignores.
              minify: {compress: true, mangle: false, codegen: true},
            },
          },
        },
      } satisfies UserConfig)
    }

    return nextConfig
  },
})
