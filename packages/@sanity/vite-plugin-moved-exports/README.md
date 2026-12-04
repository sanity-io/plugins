# @sanity/vite-plugin-moved-exports

Sanity Studio v7 moved many exports from `sanity` and `sanity/structure` to other entries, mostly
`sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/lazy` and
`/structure` subpaths. A plugin that still imports a moved name from its old entry breaks the
studio build. This Vite plugin rewrites those imports to the new entry while the code is bundled,
so a studio can run v7 before every plugin it uses has updated its imports.

## Usage

Add it to the `vite` option in `sanity.cli.ts`:

```ts
import {sanityMovedExports} from '@sanity/vite-plugin-moved-exports'
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  vite: {plugins: [sanityMovedExports()]},
})
```

Vitest does not read `sanity.cli.ts`, so tests that import plugins need it in `vitest.config.ts`
too:

```ts
import {sanityMovedExports} from '@sanity/vite-plugin-moved-exports'
import {defineConfig} from 'vitest/config'

export default defineConfig({
  plugins: [sanityMovedExports()],
})
```

Any other Vite setup that bundles a studio adds it to `plugins` the same way.

### Options

- `enabled`: set to `false` to leave every import as it is.
- `debug`: set to `true` to also print which dependencies are bundled for SSR, every rewritten
  import and how long the plugin spent.

## Output

`sanity build` and `sanity dev` print one summary on stderr of what the plugin rewrote, grouped by
package, and of the studio config options it bridges. It does not go through Vite's logger, because
`sanity build` runs Vite with `logLevel: 'silent'`. In the dev server, the summary appears once
rewrites stop for a moment. Each import and option is reported once per process. Nothing is logged
in the browser.

## How it works

- **Which exports moved** comes from the installed `sanity` package: every runtime export v7 moved is
  declared in its `.d.ts` files with a `@deprecated Moved to <entry>` tombstone. There is no list to
  keep up to date, and on a Studio without tombstones (v6) the plugin changes nothing. Whatever
  entry a tombstone names is the target: an internals entry, a public one such as `sanity/i18n` or
  `sanity/_singletons`, or another package.
- **Only statements that name a moved export change.** `import {Preview, defineType} from 'sanity'`
  becomes `import {defineType} from 'sanity'` plus `import {Preview} from '…/lazy'`. Every other
  import is left as it is, so `/lazy` loads only where the module that needs it loads. A moved name
  costs exactly what the corrected import costs. Only modules with an `import … from 'sanity…'` or
  `export … from 'sanity…'` statement are parsed.
- **Exports moved to other packages** (such as `isKeySegment` to `@sanity/types`) resolve from where
  `sanity` is installed, so they work even when the studio does not depend on that package.
- **Dev and SSR.** The rewrite also runs while Vite pre-bundles dependencies for the dev server.
  During SSR, such as schema extraction, Vite leaves dependencies to Node, so the plugin scans the
  installed packages that depend on `sanity` once per studio and has Vite bundle only those that
  import a moved export.

Update the imports at the source when the summary names your own code: `/lazy` and the internals
`/structure` entry belong in lazily loaded code only.

## Removed exports and config options

A few things v7 removed would still break an unchanged v6 studio or a published plugin. The plugin
bridges them and reports each one:

- **`useSource`** returns `useWorkspace()`. Each v7 workspace is a single source with the same
  properties. Where v6 code relied on a nested `SourceProvider` (removed in v7), it now gets the
  workspace instead of the nested source.
- **`useColorScheme`** returns `{scheme: useColorSchemeValue(), setScheme: false}`. v6 used
  `setScheme: false` for a scheme that cannot be changed; v7 has no public way to change it.
- **`DocumentStatusIndicator`** is replaced by a stand-in that renders
  `DocumentVersionsStatusIndicator` from internals `/lazy`, with its `draft`, `published` and
  `versions` props passed as `documentVersions` (each with the `_system.bundleId` v7 reads). It
  shows v7's icons for the selected perspective, not v6's dots. Only the modules that import it
  load the stand-in.
- **The studio config** (`sanity.config.*` in the studio root) has its default export passed
  through a small bridge when the config is evaluated. It moves `beta.reactActivityMode` to
  `reactActivityMode`, where v7 reads it, and drops `scheduledPublishing: {enabled: false}`, since v7
  has nothing to turn off. When `scheduledPublishing` is set otherwise the summary says that v7 no
  longer includes scheduled publishing. The summary names these options where it finds them in the
  studio's own modules; the bridge itself runs silently.

## Limitations

- **TypeScript does not see the rewrite.** The studio's own imports of moved names stay type errors
  (the moved names are typed `never` on their old entry) until those imports are changed. The
  plugin only fixes the bundle, never type checking.
- Only static `import {…} from` and `export {…} from` statements are rewritten. Namespace imports
  (`import * as sanity from 'sanity'` followed by `sanity.Preview`), `export * from 'sanity'`,
  dynamic `import('sanity')` and CommonJS `require('sanity')` are left alone and still break.
- Exports v7 removed without a new home or a stand-in stay removed.
- The config bridge only reaches a `sanity.config.*` in the studio root that imports from `sanity`,
  and only where the config is loaded through Vite. Options v7 only dropped from its types, such as
  `visionTool({beta})`, need no bridge: v7 ignores them at runtime.
- Vitest does not read `sanity.cli.ts`, so the plugin cannot reach tests unless `vitest.config.ts`
  registers it too.
