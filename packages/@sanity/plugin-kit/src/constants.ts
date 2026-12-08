export const cliName = '@sanity/plugin-kit'

export const urls = {
  refDocs: 'https://www.sanity.io/docs/reference',
  pluginReadme: 'https://github.com/sanity-io/plugins/tree/main/packages/@sanity/plugin-kit#readme',
}

export const defaultOutDir = 'dist'

/**
 * Minimum major version of `@sanity/pkg-utils` required in userland.
 *
 * plugin-kit loads `package.config.ts` via the plugin's own `@sanity/pkg-utils` (a peer
 * dependency) using the `loadConfig({cwd, pkgPath})` signature introduced in v10. Older majors
 * expose an incompatible `loadConfig({cwd})` and cannot reliably load ESM TypeScript configs.
 */
export const minPkgUtilsMajor = 10

/**
 * The Studio majors a plugin supports, set with `sanityPlugin.studio` in its package.json. `init`
 * and `inject` write these ranges and `verify-package` checks them. They are the ones `sanity`
 * itself declares on each major. For `v6-v7`, `verify-package` accepts any v6 floor in the `sanity`
 * range, and the `plugin-kit/studio-v7-exports` lint rule checks that floor against the imports the
 * plugin uses.
 */
export const studioTargets = {
  'v6-v7': {
    node: '>=22.12',
    peerDependencies: {
      'react': '^19.2.2',
      'react-dom': '^19.2.2',
      'sanity': '^6.27.0 || ^7.0.0-0',
      'styled-components': '^6.1.15',
    },
  },
  'v7': {
    node: '>=24.11',
    peerDependencies: {
      'react': '^19.3.1',
      'react-dom': '^19.3.1',
      'sanity': '^7.0.0-0',
      'styled-components': '^6.7.0',
    },
  },
} as const

/**
 * The packages sanity-io/sanity publishes with every `sanity` release, at its version. A plugin that
 * depends on one ranges it from the floor of its `sanity` peer range, so a Studio on that floor
 * shares its copy: `init` and `inject` write such ranges, and `verify-package` checks them.
 */
export const sanityPackages = [
  '@sanity/access-ui',
  '@sanity/diff',
  '@sanity/mutator',
  '@sanity/schema',
  '@sanity/types',
  '@sanity/util',
  '@sanity/validation',
  '@sanity/vision',
  'groq',
] as const

export type StudioTarget = keyof typeof studioTargets

export const defaultStudioTarget: StudioTarget = 'v6-v7'

export function isStudioTarget(value: unknown): value is StudioTarget {
  return typeof value === 'string' && Object.hasOwn(studioTargets, value)
}

/** The target a package.json selects, or the default when it selects none or an unknown one. */
export function studioTargetOf(packageJson: {sanityPlugin?: {studio?: string}}): StudioTarget {
  const studio = packageJson.sanityPlugin?.studio
  return isStudioTarget(studio) ? studio : defaultStudioTarget
}
