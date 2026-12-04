# @sanity/vite-plugin-moved-exports

Sanity Studio v7 moved many exports from `sanity` and `sanity/structure` to other entries, mostly
`sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/lazy` and
`/structure` subpaths. A plugin that still imports a moved name from its old entry breaks the
studio build, and the studio cannot fix code it installed. This Vite plugin rewrites those imports
in the studio's installed dependencies while the code is bundled, so a studio can upgrade to v7
before every plugin it uses has updated its imports.

It only rewrites import statements. It does not change studio config or plugin options, and it does
not rewrite the studio's own code: an import of a moved export there fails the build with an error
that says what to import instead.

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

Any other Vite setup that bundles a studio adds it to `plugins` the same way. It needs Vite 8.4 or
later, which the Studio v7 CLI already uses.

### Options

- `enabled`: set to `false` to leave every import as it is.
- `debug`: set to `true` to also print which dependencies are bundled for SSR, every rewritten
  import and how long the plugin spent.

## Installed dependencies and the studio's own code

A module counts as an installed dependency when its path has a `node_modules` segment, and as the
studio's own code when it does not. Modules without a file path, such as virtual modules other
plugins create, count as dependencies.

- **Dependencies** are rewritten, and the summary names each package that still imports a moved
  export from its old entry.
- **The studio's own code** is an error in `sanity build`, `sanity dev` and schema extraction,
  one per module. It names each import with its file, line and column, says where to import it
  from now, and links the migration guide:

  ```
  Update these imports in src/Preview.tsx: Sanity Studio v7 moved the exports they name.
    src/Preview.tsx:1:21  import {Preview} from 'sanity'  ->  import {Preview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
    src/Preview.tsx:1:30  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'
  Import from the internals `/lazy` and `/structure` entries only in lazily loaded code.
  @sanity/vite-plugin-moved-exports only rewrites these imports in installed dependencies, which you cannot change. See https://www.sanity.io/docs/help/v6-to-v7
  ```

  `sanity build` exits with a non-zero code. The dev server keeps running and shows the error in
  the browser until the import is fixed.

Packages in a monorepo that the studio links to (`workspace:` dependencies, `npm link`) resolve to
their real path outside `node_modules`, so they count as the studio's own code. With
`resolve.preserveSymlinks` they keep their `node_modules` path and are rewritten instead. Code
copied into the studio, outside `node_modules`, counts as the studio's own.

## Output

`sanity build` and `sanity dev` print one summary on stderr of what the plugin rewrote, grouped by
package. It does not go through Vite's logger, because `sanity build` runs Vite with
`logLevel: 'silent'`. In the dev server, the summary appears once rewrites stop for a moment. Each
import is reported once per process. Nothing is logged in the browser.

## How it works

- **Which exports moved** comes from the installed `sanity` package: every runtime export v7 moved is
  declared in its `.d.ts` files with a `@deprecated Moved to <entry>` tombstone, typed `never` or
  `Tombstone<'…'>`. There is no list to keep up to date, and on a Studio without tombstones (v6) the
  plugin changes nothing. Whatever entry a tombstone names is the target: an internals entry, a
  public one such as `sanity/i18n` or `sanity/_singletons`, or another package.
- **Only statements that name a moved export change.** `import {Preview, defineType} from 'sanity'`
  becomes `import {defineType} from 'sanity'` plus `import {Preview} from '…/lazy'`. Every other
  import is left as it is, so `/lazy` loads only where the module that needs it loads. A moved name
  costs exactly what the corrected import costs. Only modules with an `import … from 'sanity…'` or
  `export … from 'sanity…'` statement are parsed.
- **Source maps** come from Rolldown's native `MagicString` during builds and dependency
  pre-bundling. Where Vite does not provide one, such as modules the dev server serves directly,
  the rewrite keeps every line where it was.
- **Exports moved to other packages** (such as `isKeySegment` to `@sanity/types`) resolve from where
  `sanity` is installed, so they work even when the studio does not depend on that package.
- **Dev and SSR.** The rewrite also runs while Vite pre-bundles dependencies for the dev server.
  During SSR, such as schema extraction, Vite leaves dependencies to Node, so the plugin scans the
  installed packages that depend on `sanity` once per studio and has Vite bundle only those that
  import a moved export.

## Removed exports

A few exports v7 removed would still break a plugin written for v6. In dependencies, the plugin
replaces them with stand-ins and the summary names the modules that import them. In the studio's
own code, the error says what to use instead.

- **`useSource`** returns `useWorkspace()`. Each v7 workspace is a single source with the same
  properties. Where v6 code relied on a nested `SourceProvider` (removed in v7), it now gets the
  workspace instead of the nested source.
- **`useColorScheme`** returns `{scheme: useColorSchemeValue(), setScheme: false}`. v6 used
  `setScheme: false` for a scheme that cannot be changed; v7 has no public way to change it.
- **`DocumentStatusIndicator`** renders `DocumentVersionsStatusIndicator` from internals `/lazy`,
  with its `draft`, `published` and `versions` props passed as `documentVersions` (each with the
  `_system.bundleId` v7 reads). It shows v7's icons for the selected perspective, not v6's dots.
  Only the modules that import it load the stand-in.

## Limitations

- **Type checking does not see the rewrite.** The plugin only changes the bundle, so a dependency's
  type declarations that name a moved export still get its tombstone type when the studio
  type-checks.
- Only static `import {…} from` and `export {…} from` statements are rewritten or reported.
  Namespace imports (`import * as sanity from 'sanity'` followed by `sanity.Preview`),
  `export * from 'sanity'`, dynamic `import('sanity')` and CommonJS `require('sanity')` are left
  alone and still break.
- Exports v7 removed without a new home or a stand-in stay removed.
- Error positions are in the module as Vite hands it to the plugin. A plugin that transforms the
  studio's code before this one can shift them.
- Vitest does not read `sanity.cli.ts`, so the plugin cannot reach tests unless `vitest.config.ts`
  registers it too.
