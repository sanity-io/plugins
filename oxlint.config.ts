import sanityPluginKitOxlint from '@sanity/plugin-kit/oxlint'
import {defineConfig} from 'oxlint'

interface RestrictedImportsOptions {
  paths?: unknown[]
  patterns?: unknown[]
}

function isRestrictedImportsOptions(value: unknown): value is RestrictedImportsOptions {
  return typeof value === 'object' && value !== null
}

// The shared `no-restricted-imports` options, so a workspace override can extend them
const sharedRestrictedImports = sanityPluginKitOxlint.rules?.['eslint/no-restricted-imports']
const sharedRestrictedImportsOptions: RestrictedImportsOptions =
  Array.isArray(sharedRestrictedImports) && isRestrictedImportsOptions(sharedRestrictedImports[1])
    ? sharedRestrictedImports[1]
    : {}

// Shared Sanity plugin rules (plugins, options, categories, rules) live in the
// @sanity/plugin-kit config; only workspace-specific ignores and overrides belong here.
export default defineConfig({
  extends: [sanityPluginKitOxlint],
  // ESLint plugins loaded through oxlint's JS plugins support. Rules from these
  // plugins are enabled per-file-pattern in `overrides`.
  jsPlugins: ['eslint-plugin-storybook'],
  ignorePatterns: [
    // ignorePatterns do not propagate through extends, so spread the shared ones
    ...(sanityPluginKitOxlint.ignorePatterns ?? []),
    '**/storybook-static/*',
    'turbo/generators/config.ts',
    // Illustrative docs referencing optional third-party form libraries
    // (formik, react-hook-form, @tanstack/react-form, zod); not built or published
    'plugins/@sanity/form-toolkit/examples/**',
    'packages/@sanity/plugin-kit/assets/**',
    'packages/@sanity/plugin-kit/test/fixtures/**',
    // AILF reference solutions - graded artefacts, not part of the plugins build
    'plugins/**/.ailf/tasks/**/*.reference.ts',
    // Runs sanity 6.27.0. The monorepo typechecks Studio v7 only, with no tsconfig
    // paths to give this studio its own `sanity`, so the v6/v7 mix is not part of `pnpm lint`.
    'dev/test-studio-legacy/**',
  ],
  rules: {
    // This monorepo builds plugins with React Compiler, so unlike the plugin-kit preset
    // (which mostly relies on category defaults) every React Compiler rule is enabled:
    // https://oxc.rs/blog/2026-08-18-react-compiler-support.html#oxlint
    'react/capitalized-calls': 'error',
    'react/exhaustive-effect-dependencies': 'error',
    'react/hooks': 'error',
    'react/invariant': 'error',
    'react/memo-dependencies': 'error',
    'react/no-deriving-state-in-effects': 'error',
    'react/rule-suppression': 'error',
    'react/syntax': 'error',
    'react/todo': 'error',
    'react/unsupported-syntax': 'error',
    'react/void-use-memo': 'error',
    // One import statement per module, with type-only names as inline `type` specifiers.
    'import/no-duplicates': ['error', {preferInline: true}],
    // This monorepo opts in to the experimental plugin-kit rule, which is off in the preset
    'plugin-kit/studio-v7-exports': 'error',
  },
  overrides: [
    {
      // Studio v7 makes `SourceClientOptions` `never`, and its replacement `WorkspaceClientOptions`
      // does not exist on v6, so these plugins need their own follow-up
      files: [
        'plugins/@sanity/sanity-plugin-async-list/src/types.ts',
        'plugins/sanity-plugin-utils/src/hooks/useImageUrlBuilder.tsx',
        'plugins/sanity-plugin-utils/src/hooks/useImageUrlBuilderImage.tsx',
      ],
      rules: {'plugin-kit/studio-v7-exports': 'off'},
    },
    {
      files: ['e2e/**/*.ts'],
      rules: {
        'no-console': 'off',
        // Setup/cleanup scripts paginate GitHub and delete datasets sequentially.
        'no-await-in-loop': 'off',
        'no-unsafe-type-assertion': 'off',
      },
    },
    {
      files: ['turbo/generators/**/*.ts'],
      rules: {
        'no-console': 'off',
        'no-unsafe-type-assertion': 'off',
      },
    },
    {
      // Copied from sanity core, where these rules are not enforced
      files: ['plugins/@sanity/scheduled-publishing/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
        'jsx-a11y/prefer-tag-over-role': 'off',
        'react/no-array-index-key': 'off',
        // Uses the same deprecated Studio and @sanity/ui APIs as core
        'typescript/no-deprecated': 'off',
        'eslint/no-restricted-imports': [
          'error',
          {
            ...sharedRestrictedImportsOptions,
            paths: [
              ...(sharedRestrictedImportsOptions.paths ?? []),
              {
                name: 'styled-components',
                message: 'Style with CSS Modules (`*.module.css`) instead.',
              },
            ],
          },
        ],
      },
    },
    {
      // The whole package is deprecated, so it can't avoid its own deprecated API
      files: [
        'plugins/@sanity/cross-dataset-duplicator/src/**/*.{ts,tsx}',
        'dev/test-studio/src/cross-dataset-duplicator/**/*.tsx',
      ],
      rules: {'typescript/no-deprecated': 'off'},
    },
    {
      // `@sanity/studio-secrets` is deprecated, and these still depend on it
      files: [
        'plugins/@sanity/studio-secrets/src/**/*.{ts,tsx}',
        'plugins/@sanity/personalization-plugin/src/**/Secrets.tsx',
        'plugins/@sanity/sanity-plugin-async-list/src/components/async-list.tsx',
        'plugins/sanity-plugin-cloudinary/src/components/{AssetDiff,AssetListFunctions,AssetPreview,CloudinaryInput,CloudinaryReferenceInput,SecretsConfigView}.tsx',
        'plugins/sanity-plugin-cloudinary/src/components/asset-source/CloudinaryAssetSource.tsx',
        'dev/test-studio/src/studio-secrets/**/*.tsx',
      ],
      rules: {'typescript/no-deprecated': 'off'},
    },
    {
      // `@sanity/table` is deprecated, and these still depend on it
      files: ['plugins/@sanity/table/src/**/*.{ts,tsx}', 'dev/test-studio/src/table/**/*.tsx'],
      rules: {'typescript/no-deprecated': 'off'},
    },
    {
      files: ['plugins/sanity-naive-html-serializer/src/**/*.ts'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
      },
    },
    {
      files: ['plugins/@sanity/embeddings-index-ui/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
        'promise/always-return': 'off',
      },
    },
    {
      files: ['plugins/sanity-plugin-mux-input/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
        'promise/always-return': 'off',
        'typescript/no-base-to-string': 'off',
        'typescript/no-useless-default-assignment': 'off',
        'typescript/no-redundant-type-constituents': 'off',
        'jsx-a11y/media-has-caption': 'off',
        'jsx-a11y/label-has-associated-control': 'off',
        'unicorn/prefer-add-event-listener': 'off',
        'no-await-in-loop': 'off',
        'typescript/consistent-return': 'off',
        'import/no-commonjs': 'off',
        'oxc/no-map-spread': 'off',
      },
    },
    {
      files: ['plugins/sanity-plugin-media/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        // zodFormResolver bridges a type-only zod v3/v4 mismatch whose inferred types depend on
        // dependency hoisting, so this assertion is only "unnecessary" for some install graphs
        'no-unnecessary-type-assertion': 'off',
        'restrict-template-expressions': 'off',
        'promise/always-return': 'off',
        'typescript/unbound-method': 'off',
        'typescript/no-redundant-type-constituents': 'off',
        'typescript/no-unnecessary-type-conversion': 'off',
        'import/no-commonjs': 'off',
        'jsx-a11y/control-has-associated-label': 'off',
        'jsx-a11y/no-static-element-interactions': 'off',
        'jsx-a11y/click-events-have-key-events': 'off',
        'react/no-array-index-key': 'off',
        'jsx-a11y/media-has-caption': 'off',
        'oxc/no-map-spread': 'off',
        'unicorn/prefer-add-event-listener': 'off',
        'no-await-in-loop': 'off',
        'react/no-unstable-nested-components': 'off',
      },
    },
    {
      // Casting Sanity input props to the plugin's input component props is a known
      // pattern, as is asserting the gmp-place-autocomplete custom event type.
      files: ['plugins/@sanity/google-maps-input/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
      },
    },
    {
      files: ['plugins/@sanity/personalization-plugin/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
        'no-base-to-string': 'off',
        'no-await-in-loop': 'off',
      },
    },
    {
      files: ['plugins/sanity-plugin-cloudinary/src/**/*.{ts,tsx}'],
      rules: {
        'no-unsafe-type-assertion': 'off',
      },
    },
    {
      files: ['plugins/sanity-naive-html-serializer/test/**/*.ts'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'restrict-template-expressions': 'off',
      },
    },
    {
      files: ['plugins/@sanity/hierarchical-document-list/src/**'],
      rules: {
        // Legacy code interfaces with the loosely-typed react-sortable-tree API
        'no-unsafe-type-assertion': 'off',
        // Scaffold blocks and split text segments are purely positional
        'react/no-array-index-key': 'off',
      },
    },
    {
      files: ['packages/@sanity/plugin-kit/**/*.ts'],
      rules: {
        // plugin-kit is a Node CLI tool ported from sanity-io/plugin-kit; console is its UI
        // and the legacy codebase predates these stylistic rules
        'no-await-in-loop': 'off',
        'no-console': 'off',
        'no-map-spread': 'off',
        'no-misused-spread': 'off',
        'no-named-as-default': 'off',
        'no-unnecessary-boolean-literal-compare': 'off',
        'no-unnecessary-template-expression': 'off',
        'no-unnecessary-type-parameters': 'off',
        'no-unsafe-type-assertion': 'off',
        'no-useless-fallback-in-spread': 'off',
        'prefer-set-has': 'off',
        'preserve-caught-error': 'off',
        'unbound-method': 'off',
      },
    },
    {
      // XState v5's canonical typing pattern relies on `{} as Context` style assertions,
      // which drive the machine's generic type inference and are never truly unnecessary
      files: ['plugins/sanity-plugin-dashboard-widget-vercel/src/machines/*.ts'],
      rules: {
        'no-unsafe-type-assertion': 'off',
        'no-unnecessary-type-assertion': 'off',
      },
    },
    {
      // The CSF rule set from eslint-plugin-storybook's flat/recommended config,
      // scoped to the same story file patterns (warn-level rules bumped to error
      // to match the rest of this config, which also runs with denyWarnings).
      files: ['**/*.stories.{js,jsx,mjs,cjs,ts,tsx}', '**/*.story.{js,jsx,mjs,cjs,ts,tsx}'],
      rules: {
        'storybook/await-interactions': 'error',
        'storybook/context-in-play-function': 'error',
        'storybook/default-exports': 'error',
        'storybook/hierarchy-separator': 'error',
        'storybook/no-redundant-story-name': 'error',
        'storybook/no-renderer-packages': 'error',
        'storybook/prefer-pascal-case': 'error',
        'storybook/story-exports': 'error',
        'storybook/use-storybook-expect': 'error',
        'storybook/use-storybook-testing-library': 'error',
      },
    },
    {
      // no-uninstalled-addons resolves its packageJsonLocation option relative to
      // the working directory (the repo root when run via `pnpm lint`), so point
      // it at the storybook app's manifest where the addons are installed.
      files: ['**/.storybook/main.{js,cjs,mjs,ts}'],
      rules: {
        'storybook/no-uninstalled-addons': [
          'error',
          {packageJsonLocation: './dev/storybook/package.json'},
        ],
      },
    },
  ],
})
