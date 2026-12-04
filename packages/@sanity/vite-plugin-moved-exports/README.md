# @sanity/vite-plugin-moved-exports

Sanity Studio v7 moved many exports from `sanity` and `sanity/structure` to other entries, mostly
`sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/lazy` and
`/structure` subpaths. A plugin that still imports a moved name from its old entry breaks the
studio build. This Vite plugin rewrites those imports to the new entry while the code is bundled,
so a studio can run v7 before every plugin it uses has updated its imports.

## Usage

```ts
import {sanityMovedExports} from '@sanity/vite-plugin-moved-exports'
// sanity.cli.ts
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  vite: {plugins: [sanityMovedExports()]},
})
```

Any other Vite setup that bundles a studio adds it to `plugins` the same way. Pass
`sanityMovedExports({enabled: false})` to turn it off.

## How it works

- **Which exports moved** comes from the installed `sanity` package: every runtime export v7 moved is
  declared in its `.d.ts` files with a `@deprecated Moved to <entry>` tombstone. There is no list to
  keep up to date, and on a Studio without tombstones (v6) the plugin changes nothing.
  Whatever entry a tombstone names is the target: an internals entry, a public one such as
  `sanity/i18n` or `sanity/_singletons`, or another package.
- **Only statements that name a moved export change.** `import {Preview, defineType} from 'sanity'`
  becomes `import {defineType} from 'sanity'` plus `import {Preview} from '…/lazy'`. Every other
  import is left as it is, so `/lazy` loads only where the module that needs it loads. A moved name
  costs exactly what the corrected import costs.
- **Exports moved to other packages** (such as `isKeySegment` to `@sanity/types`) resolve from where
  `sanity` is installed, so they work even when the studio does not depend on that package.
- **Dev and SSR.** The rewrite also runs while Vite pre-bundles dependencies for the dev server.
  During SSR, such as schema extraction, Vite leaves dependencies to Node, so the plugin scans the
  installed packages that depend on `sanity` and has Vite bundle only those that import a moved
  export.
- Each rewritten module is reported once in the build output. Update its imports at the source:
  `/lazy` and the internals `/structure` entry belong in lazily loaded code only.

## Limitations

- Only static `import {…} from` and `export {…} from` statements are rewritten. Namespace imports
  (`import * as sanity from 'sanity'` followed by `sanity.Preview`), `export * from 'sanity'`,
  dynamic `import('sanity')` and CommonJS `require('sanity')` are left alone and still break.
- Exports v7 removed without a new home stay removed.
- Type errors are out of reach: TypeScript still sees the moved names as `never` in the studio's own
  code until its imports are updated.
