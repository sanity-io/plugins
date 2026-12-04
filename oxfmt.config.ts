import pluginKitOxfmt from '@sanity/plugin-kit/oxfmt'
import {defineConfig} from 'oxfmt'

// Shared Sanity plugin formatting settings live in the @sanity/plugin-kit preset;
// only workspace-specific ignore patterns belong here.
export default defineConfig({
  ...pluginKitOxfmt,
  ignorePatterns: [
    ...(pluginKitOxfmt.ignorePatterns ?? []),
    'storybook-static/**',
    'CHANGELOG.md',
    'turbo/**/*.hbs',
    // SAPP-5002 rehearsal: imported third-party plugins keep their own formatting
    'third-party/**',
    // The CSS module typings css-modules-kit writes (`pnpm css:types`): gitignored output in
    // the generator's own formatting
    '**/generated/**/*.module.css.d.ts',
  ],
})
