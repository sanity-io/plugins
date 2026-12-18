# @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules

[![Sanity Studio v7 support](https://are-we-v7-yet.sanity.dev/package/@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules/badge.svg)](https://are-we-v7-yet.sanity.dev/package/@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules)

A short-lived, temporary fix: it lets a studio that works on Sanity Studio v6 upgrade to v7 and use
it while the authors of the plugins it installs add support for v7.

Sanity Studio v7 moved many exports from `sanity` and `sanity/structure` to other entries, mostly
`sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/lazy` and
`/structure` subpaths, dropped `sanity/desk`, whose exports moved to `sanity/structure`, and removed
a few exports. A plugin that still imports a moved or removed name the v6 way breaks the studio
build, and the studio cannot fix code it installed. This Vite plugin fixes those imports in
`node_modules` while the code is bundled.

It only ever changes code inside `node_modules`, never code the studio owns and can change itself:
an import of a moved export in `src`, `sanity.config.ts`, a linked workspace package or anything
else outside `node_modules` fails the build with an error that says what to import instead. It only
rewrites import statements. It does not change studio config or plugin options.

## Usage

Requires Sanity Studio v7 (`sanity` peer `^7.0.0-0`) and Vite 8.4 or later, which the Studio v7 CLI
already uses.

Add it to the `vite` option in `sanity.cli.ts`:

```ts
import {temporaryStudioV7CompatForNodeModules} from '@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules'
import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  vite: {plugins: [temporaryStudioV7CompatForNodeModules()]},
})
```

Vitest does not read `sanity.cli.ts`, so tests that import plugins need it in `vitest.config.ts`
too:

```ts
import {temporaryStudioV7CompatForNodeModules} from '@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules'
import {defineConfig} from 'vitest/config'

export default defineConfig({
  plugins: [temporaryStudioV7CompatForNodeModules()],
})
```

Any other Vite setup that bundles a studio adds it to `plugins` the same way.

### Options

- `enabled`: set to `false` to leave every import as it is.
- `debug`: set to `true` to also print which dependencies are bundled for SSR, every rewritten
  import and how long the plugin spent.

### Removing it

Each build prints which packages it still fixes. Check
[Are we v7 yet?](https://are-we-v7-yet.sanity.dev/third-party) for the current v7 migration status
of those plugins. Once those packages support v7, update them, and remove the plugin when the
summary no longer appears.

## Only code inside `node_modules`

Before it changes a module that imports a moved export, the plugin resolves the module's real path,
following symlinks, and looks at the part of it inside the studio:

- **In a `node_modules` directory**, such as an installed package, a package in the pnpm store or a
  dependency Vite pre-bundled: the imports are rewritten, and the summary names the package.
- **Anywhere else**: the studio owns the module, so it is an error in `sanity build`, `sanity dev`
  and schema extraction, one per module. That covers the studio's own files, packages in a monorepo
  that the studio links to (`workspace:` dependencies, `npm link`), also with
  `resolve.preserveSymlinks`, and code copied into the studio. The error names each import with its
  file, line and column, says where to import it from now, and links the migration guide:

  ```
  Update these imports in src/Preview.tsx: Sanity Studio v7 moved the exports they name.
    src/Preview.tsx:1:21  import {Preview} from 'sanity'  ->  import {Preview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
    src/Preview.tsx:1:30  import {useTranslation} from 'sanity'  ->  import {useTranslation} from 'sanity/i18n'
  Import from the internals `/lazy` and `/structure` entries only in lazily loaded code.
  @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules only rewrites imports inside node_modules, never the studio's own code. See https://www.sanity.io/docs/help/v6-to-v7
  ```

  `sanity build` exits with a non-zero code. The dev server keeps running and shows the error in
  the browser until the import is fixed.

- **Without a file**, such as a virtual module another plugin creates: it is left alone.

A studio that is itself inside a `node_modules` directory still owns its files: only a
`node_modules` directory below the studio, or one outside it that dependencies are hoisted to,
counts.

## Removed exports

A few exports v7 removed have a public successor that does the same job. In `node_modules`, the
plugin replaces them with small stand-ins built on that successor, and the summary marks them with
`(stand-in)`. In the studio's own code, the error says what to use instead.

- **`useSource`** returns `useWorkspace()`. Each v7 workspace is a single source with the same
  properties. Where v6 code relied on a nested `SourceProvider` (removed in v7), it now gets the
  workspace instead of the nested source.
- **`useColorScheme`** returns `{scheme: useColorSchemeValue(), setScheme: false}`. v6 used
  `setScheme: false` for a scheme that cannot be changed; v7 has no public way to change it.

A stand-in only applies when the installed `sanity` lists its export as removed.

## Output

`sanity build` and `sanity dev` print one summary on stderr of what the plugin rewrote, grouped by
package. It does not go through Vite's logger, because `sanity build` runs Vite with
`logLevel: 'silent'`. In the dev server, the summary appears once rewrites stop for a moment. Each
import is reported once per process. Nothing is logged in the browser.

## How it works

- **Which exports moved or were removed** comes from `lib/export-changes.json` in the installed
  `sanity` package, the list of exports v7 moved or removed, by the v6 entry they were imported
  from. There is no list to keep up to date, and when the installed `sanity` does not publish it,
  the plugin changes nothing. Only runtime exports are rewritten, since types never reach the bundle.
  Whatever entry the list names is the target: an internals entry, a public one such as
  `sanity/i18n` or `sanity/_singletons`, or another package.
- **Renamed exports** are imported under their new name with the old one as the alias:
  `import {deskTool} from 'sanity/desk'` becomes
  `import {structureTool as deskTool} from 'sanity/structure'`.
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
  installed packages once per studio and has Vite bundle only those that import a moved or removed
  export, and the installed packages the studio reaches them through, since Node resolves an
  unbundled package's own imports without Vite. Bundling a package does not rewrite it: only its
  imports of moved or removed exports change, and only inside `node_modules`.

## Limitations

- **Type checking does not see the rewrite.** The plugin only changes the bundle, so a dependency's
  type declarations that name a moved export still get its tombstone type when the studio
  type-checks.
- Only static `import {…} from` and `export {…} from` statements are rewritten or reported.
  Namespace imports (`import * as sanity from 'sanity'` followed by `sanity.Preview`),
  `export * from 'sanity'`, dynamic `import('sanity')` and CommonJS `require('sanity')` are left
  alone and still break.
- Exports v7 removed without a stand-in, such as `DocumentStatusIndicator`, stay removed: the build
  fails on them as it would without the plugin.
- Error positions are in the module as Vite hands it to the plugin. A plugin that transforms the
  studio's code before this one can shift them.
- Vitest does not read `sanity.cli.ts`, so the plugin cannot reach tests unless `vitest.config.ts`
  registers it too.
