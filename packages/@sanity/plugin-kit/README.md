# @sanity/plugin-kit

## What is it?

`@sanity/plugin-kit` is an opinionated, enhanced [Sanity](https://www.sanity.io/) plugin development experience.

It provides a set of CLI commands for initializing, verifying and testing a Sanity plugin for Sanity Studio.

```sh
# Initialize a new Sanity plugin project
npx @sanity/plugin-kit@latest init my-sanity-plugin
```

```sh
# Verify your plugin package
npx @sanity/plugin-kit@latest verify-package
```

`@sanity/plugin-kit` assumes and recommends [`@sanity/pkg-utils`](https://github.com/sanity-io/pkg-utils#sanitypkg-utils) for building,
and [Yalc](https://github.com/wclr/yalc) with watch for testing the plugin in Sanity Studio.
Check the [FAQ](#faq) fro more on these.

## Table of contents

- [Installation](#installation)
- [Initialize a new plugin](#initialize-a-new-plugin)
- [Formatting with oxfmt](#formatting-with-oxfmt)
- [Linting with oxlint](#linting-with-oxlint)
- [Linting CSS with stylelint](#linting-css-with-stylelint)
- [Supporting Studio v6 and v7](#supporting-studio-v6-and-v7)
- [Verify plugin package](#verify-plugin-package)
- [Inject config into existing package](#inject-config-into-existing-package)
- [Testing a plugin in Sanity Studio](#testing-a-plugin-in-sanity-studio)
- [FAQ](#faq) aka "Do I _have_ to use this plugin-kit?" aka No
- [Configuration reference](#configuration-reference)
- [Developing plugin-kit](#develop-plugin-kit)

## Installation

> npm install --save-dev @sanity/plugin-kit

Running the plugin-kit CLI requires Node.js 24 or newer. Plugins scaffolded by plugin-kit are not
affected by this requirement: they declare Node.js `>=22.12`.

### Install build tool

`@sanity/plugin-kit` assumes the plugin will use [@sanity/pkg-utils](https://github.com/sanity-io/pkg-utils#sanitypkg-utils) for build and watch:

> npm install --save-dev @sanity/pkg-utils

## Initialize a new plugin

### Quickstart

First, run the init command:

```bash
# Initialize a new plugin (outside of your Sanity studio folder)
npx @sanity/plugin-kit@latest init sanity-plugin-testing-it-out

# Make your plugin linkable, and compile an initial version
cd sanity-plugin-testing-it-out
npm run link-watch

# In another shell
cd /path/to/my-studio
# now link the plugin to your Sanity studio using the command indicated by link-watch output (see below)
```

Run **ONE** of the below commands, **based on the package manager** used in your studio:

```bash
# studio uses yarn
cd /path/to/my-studio
yalc add --link sanity-plugin-testing-it-out && yarn install
```

```bash
# studio uses npm
cd /path/to/my-studio
npx yalc add sanity-plugin-testing-it-out && npx yalc link sanity-plugin-testing-it-out && npm install
```

Now, configure the plugin in `sanity.config.ts` (or .js) in Sanity Studio:

```ts
import {defineConfig} from 'sanity'
import {myPlugin} from 'sanity-plugin-testing-it-out'

export default defineConfig({
  //...
  plugins: [myPlugin({})],
})
```

Start the Sanity Studio development server:

```bash
sanity dev
```

Check browser console: the plugin should have logged `"hello from my-sanity-plugin"`.
Since the plugin is running in watch mode, any changes you make to the plugin code will be reloaded in the studio.

### Init options

The init commands has several config flags, run

```
npx @sanity/plugin-kit@latest init --help
```

for up-to-date specifics.

## Formatting with oxfmt

Plugins are formatted with [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) using a shared
preset exported as `@sanity/plugin-kit/oxfmt`. `plugin-kit init` sets this up automatically: it adds
an `oxfmt` devDependency, a `format` script, and an `oxfmt.config.ts` re-exporting the preset:

```ts
export {default} from '@sanity/plugin-kit/oxfmt'
```

The config file belongs next to the `package.json` that installs and runs oxfmt. In a monorepo that
is the workspace root, so every package is formatted the same way; in a standalone plugin repository
it is the plugin directory itself.

Oxfmt has no `extends` mechanism. To customize, spread the preset and override options:

```ts
import pluginKitOxfmt from '@sanity/plugin-kit/oxfmt'
import {defineConfig} from 'oxfmt'

export default defineConfig({
  ...pluginKitOxfmt,
  ignorePatterns: [...(pluginKitOxfmt.ignorePatterns ?? []), 'CHANGELOG.md'],
})
```

Note: oxfmt loads TypeScript config files with Node's native TypeScript support, which requires
Node `^20.19 || >=22.18`.

Migrating a plugin from prettier? Remove the prettier config file (custom options can be migrated
with `npx oxfmt --migrate=prettier`), drop the `prettier`, `prettier-plugin-packagejson` and
`eslint-plugin-prettier` devDependencies, and add the `oxfmt.config.ts` above.

## Linting with oxlint

Plugins are linted with [oxlint](https://oxc.rs/docs/guide/usage/linter.html) using a shared config
exported as `@sanity/plugin-kit/oxlint`. It enables type-aware rules and TypeScript type checking
(via [oxlint-tsgolint](https://github.com/oxc-project/tsgolint)), treats warnings as errors, and
turns on the React, React Compiler, import, promise, a11y and unicorn rule sets - the same setup
the [sanity-io/plugins](https://github.com/sanity-io/plugins) monorepo uses. Because oxlint
type-checks as part of linting, there is no separate `tsc` step.

`plugin-kit init` sets this up automatically: it adds `oxlint` and `oxlint-tsgolint`
devDependencies, a `lint` script, and an `oxlint.config.ts` re-exporting the shared config:

```ts
export {default} from '@sanity/plugin-kit/oxlint'
```

Like the oxfmt config, the `oxlint.config.ts` belongs next to the `package.json` that installs and
runs oxlint: the workspace root in a monorepo, otherwise the plugin directory. To customize,
[extend](https://oxc.rs/docs/guide/usage/linter/config.html#extend-shared-configs) the shared
config and add your own options (`ignorePatterns` do not propagate through `extends`, so spread
them explicitly when adding your own):

```ts
import sanityPluginKitOxlint from '@sanity/plugin-kit/oxlint'
import {defineConfig} from 'oxlint'

export default defineConfig({
  extends: [sanityPluginKitOxlint],
  ignorePatterns: [...(sanityPluginKitOxlint.ignorePatterns ?? []), 'examples/**'],
  overrides: [
    {
      files: ['test/**'],
      rules: {'no-console': 'off'},
    },
  ],
})
```

Note: TypeScript config files require the Node-based `oxlint` package and Node `>=22.18`.

Migrating a plugin from eslint? Remove the eslint config files and the eslint devDependencies
(`eslint`, `eslint-config-*`, `eslint-plugin-*`, `@typescript-eslint/*`), and add the
`oxlint.config.ts` above.

## Linting CSS with stylelint

Plugins that ship stylesheets - CSS modules, say - lint them with [stylelint](https://stylelint.io)
using a shared config exported as `@sanity/plugin-kit/stylelint`. It extends
[`stylelint-config-recommended`](https://github.com/stylelint/stylelint-config-recommended), which
catches what a browser would drop silently (unknown properties and values, invalid selectors,
duplicate declarations) on top of the parse errors every run reports, and
[`stylelint-config-css-modules`](https://github.com/pascalduez/stylelint-config-css-modules) for the
CSS modules syntax (`:global()`, `:local()`, `composes`) the recommended rules would otherwise flag.
Formatting stays with oxfmt, so the config turns off the one formatting rule the CSS modules config
brings along. Both configs are dependencies of `@sanity/plugin-kit`, so the plugin only installs
`stylelint` itself:

> npm install --save-dev stylelint

Then add a `lint:css` script and a `stylelint.config.mjs` next to the `package.json` that runs
stylelint (the workspace root in a monorepo, otherwise the plugin directory):

```json
{
  "scripts": {
    "lint:css": "stylelint \"**/*.css\" --allow-empty-input"
  }
}
```

```js
export {default} from '@sanity/plugin-kit/stylelint'
```

To customize, spread the preset and add your own options:

```js
import pluginKitStylelint from '@sanity/plugin-kit/stylelint'

export default {
  ...pluginKitStylelint,
  ignoreFiles: [...(pluginKitStylelint.ignoreFiles ?? []), 'storybook-static/**'],
}
```

The config file is `.mjs` (or `.js`) rather than `.ts` on purpose: stylelint loads TypeScript
configs through the TypeScript compiler API, which TypeScript 7 no longer ships. stylelint 17 has
no GitHub Actions formatter either; to get annotations in CI, register a
[problem matcher](https://github.com/actions/toolkit/blob/main/docs/problem-matchers.md) for its
default output, like the one in this repository's `.github/problem-matchers/stylelint.json`.

## Supporting Studio v6 and v7

`verify-package` checks a plugin against the Studio majors it supports, set with
`sanityPlugin.studio` in its package.json. Without it, the target is `"v6-v7"`; set `"v7"` for a
plugin that supports Studio v7 only:

```json
{
  "sanityPlugin": {
    "studio": "v7"
  }
}
```

| `studio` | `sanity` peer                            | `react`, `react-dom` peers | `styled-components` peer | `engines.node` |
| -------- | ---------------------------------------- | -------------------------- | ------------------------ | -------------- |
| `v6-v7`  | `^6.27.0 \|\| ^7.0.0-0`, or any v6 floor | `^19.2.2`                  | `^6.1.15`                | `>=22.12`      |
| `v7`     | `^7.0.0-0`                               | `^19.3.1`                  | `^6.7.0`                 | `>=24.11`      |

These are the ranges `sanity` itself declares on each major. `init` and `inject` write the `v6-v7`
ones, and `verify-package` checks them (`react`, `react-dom` and `styled-components` only when the
plugin declares them, and as peers, not dependencies). Turn the check off with
`"sanityPlugin": {"verifyPackage": {"peerDependencies": false}}`.

The README that `init` and `inject` write opens with a badge for each Studio major the `sanity`
peer allows, v6 then v7. Each one links to the plugin's page on that major's report, such as
[are-we-v7-yet.sanity.dev](https://are-we-v7-yet.sanity.dev), and says whether its latest release
passes there.

For `v6-v7`, `^6.27.0` is the default, not a requirement: `verify-package` accepts any `sanity`
range that allows Studio v7 and Studio v6 from some 6.x floor, as low as 6.0.0. The floor a plugin
needs depends on what it imports. Studio v7 moved many exports to new paths, and Studio v6 exports
each of them from that path from a given version, from 6.0.0 up to the next planned release. The
internals entries likewise gained their names release by release. `plugin-kit/studio-v7-exports`
compares that version with the v6 floor of the plugin's own `sanity` peer range, so the required
floor is the highest version among the moved and internals imports the plugin uses. A plugin that
uses none of them can stay on `^6.0.0 || ^7.0.0-0`. A range the rule cannot read, such as
`catalog:`, counts as the default.

The packages sanity publishes with every release, at its version (`@sanity/access-ui`,
`@sanity/diff`, `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`,
`@sanity/validation`, `@sanity/vision` and `groq`), range from the same floor as the `sanity` peer,
so a Studio on that floor shares its copy instead of installing another one for the plugin: the v6
floor for `v6-v7` (`^6.27.0 || ^7.0.0` with the default peer), the v7 floor for `v7` (`^7.0.0`),
never an older major. `init` and `inject` write those ranges for the ones a plugin lists, and
`verify-package` checks them in `dependencies`, `devDependencies` and `peerDependencies`. Turn the
check off with `"sanityPlugin": {"verifyPackage": {"sanityPackages": false}}`.

The shared oxlint config holds the import rules. `plugin-kit/sanity-ui-dependency`,
`plugin-kit/sanity-ui-styles` and `plugin-kit/sanity-studio-plugin-keyword` are on; turn one off
with `'plugin-kit/sanity-ui-styles': 'off'` in the `rules` of `oxlint.config.ts`.
`plugin-kit/studio-v7-exports` is experimental and off until a plugin turns it on with
`'plugin-kit/studio-v7-exports': 'error'`:

> **Experimental:** try it early by turning it on. Its results are not authoritative yet: it is
> built on sanity releases that are not stable (6.28.0 and v7), so it can be slightly wrong, and a
> finding is a prompt to look, not a verdict. Its behaviour may change once 6.28.0 is published and
> once v7 is stable.

- `plugin-kit/studio-v7-exports` (experimental, off by default) flags imports of `sanity` exports that Studio v7 moves, removes,
  or makes `@internal`.
  - A moved import is rewritten by `--fix` to its new path, keeping the local name when v7 renames
    it, when the plugin's v6 floor exports it there. For the `v7` target it always is.
  - When the new path needs a later v6 than the floor, the import is reported without a fix, with
    the version it needs, and whether that version is only planned: raise the v6 part of the
    `sanity` range to it, or keep the import, with a disable comment, until the plugin can.
  - An import that is already on the new path, or on an internals entry, is reported when the floor
    is below the version that path needs. An internals name that no v6 release exports is reported
    too.
  - A move to another package, such as `@sanity/types`, is always rewritten, since its version does
    not depend on `sanity`; the message says to add that package to the plugin's dependencies.
  - An import from `…/_dangerously_use_private_internals_that_do_not_follow_semver/lazy`
    or `…/structure` belongs in code that is loaded lazily: load the component that uses it with
    React `lazy()`, and import hooks inside that component as usual.
  - Names that are new in v7 on a public entry are not covered, so with `v6-v7` such an import is
    not flagged.
- `plugin-kit/sanity-ui-dependency` requires `@sanity/ui`, or the npm alias it is imported through
  (such as `"ui5": "npm:@sanity/ui@^5"`), in `dependencies` (not `devDependencies` or
  `peerDependencies`) when a published package imports it.
- `plugin-kit/sanity-ui-styles` requires each entrypoint in the package.json `exports` that uses
  `@sanity/ui` to import the stylesheet of the major the plugin depends on: `@sanity/ui/styles.css`
  for v4 and v5, which ship their static styles as a plain stylesheet that is not injected at
  runtime (through an alias, `ui5/styles.css`). An entrypoint uses it when it imports it, itself or
  through the package's own modules, statically or with `import()`; type-only imports do not count,
  so entrypoints that never render it, such as migrations, are left alone. v3 and older ship no
  stylesheet. `--fix` adds the import.
- `plugin-kit/sanity-studio-plugin-keyword` requires `sanity-studio-plugin` in the package.json
  `keywords` of a published (not `private`) package, so `keywords:sanity-studio-plugin` searches on
  npm find it. oxlint only lints source files, so it reports at each entrypoint in the package.json
  `exports`. `init` and `inject` add the keyword.

The data behind `plugin-kit/studio-v7-exports` is the `lib/export-changes.json` that `sanity`
ships from 7.0.0 on: every v6 export that v7 moves, removes or makes `@internal`, and the first v6
release that exports each one at its new path. The rule reads it from the `sanity` the linted
package resolves, and only reports once that `sanity` ships the file: with Studio v6 installed, it
reports nothing. It never fetches anything.

## Verify plugin package

Verify that the plugin package is configured correctly by running:

> npx @sanity/plugin-kit@latest verify-package

### What does it do?

- Check package.json for:
  - recommended script commands
  - ESM-only configuration (bans CJS `main`/`module` fields, `require` export conditions and `.cjs` export targets)
  - @sanity/pkg-utils devDependency (and required major version)
  - `engines.node` and the peer dependency ranges of the plugin's [Studio target](#supporting-studio-v6-and-v7)
  - `@sanity/types`, `groq` and the other packages sanity publishes with every release ranged from the floor of the `sanity` peer
  - no publishing of `src` via the `files` array
- Check for redundant legacy tooling config (for example Babel) and deprecated build tools
- Check that the plugin is formatted with oxfmt using the shared `@sanity/plugin-kit/oxfmt` preset (and that no legacy prettier config remains)
- Check that the plugin lints with oxlint using the shared `@sanity/plugin-kit/oxlint` config (and that no legacy eslint config remains)
- Check tsconfig.json settings

Each check will explain why it is needed, steps to fix it and how it can be individually disabled.

### What it is _not_

`verify-package` is _not_ a codemod tool. It will only check files and recommended settings: it will not change any files.

Consider using `npx @sanity/plugin-kit@latest inject` if you want to add recommended plugin configuration automatically.
See the [Inject docs](#inject-config-into-existing-package) for more on this.

### Fail fast mode

```sh
npx @sanity/plugin-kit@latest verify-package --single
```

This will only output the first validation that fails. Useful when working through the list of issues by fixing and rerunning the command.

## Inject config into existing package

```
npx @sanity/plugin-kit@latest inject
```

will inject recommended plugin package boilerplate into an existing plugin.
Be sure to commit any local changes before running this command, so you can easily revert anything
you dont want.

Consult the inject command CLI help:

```
npx @sanity/plugin-kit@latest inject --help
```

for up-to-date specifics.

### Presets

The inject command can do more work by adding presets. Consult the individual preset docs for details:

- [semver-workflow](./docs/semver-workflow.md) - Add an opinionated Github workflow to automate NPM releases
- [renovatebot](./docs/renovatebot.md) - Add opinionated Renovatebot config to make dependency management a breeze
- [ui](./docs/ui.md) - Add [@sanity/ui](https://github.com/sanity-io/ui) to build plugin UIs.

## Testing a plugin in Sanity Studio

Ensure you have the following script setup in package.json:

```json
{
  "scripts": {
    "link-watch": "plugin-kit link-watch"
  }
}
```

Then, in a shell, run:

```sh
npm run link-watch
```

This will publish the plugin to a local [yalc](https://github.com/wclr/yalc) registry.

In another shell, in your test Sanity Studio directory, run:

```sh
npx yalc add <your-plugin-package> && npx yalc add <your-plugin-package> --link && npm install
```

You can now change your plugin code, which will:

1. Trigger a rebuild using your watch task
2. Update the files in the plugin output directory
3. Trigger a `yalc publish --push`
4. Update the files in your Sanity Studio
5. Trigger hot-reload; you should see changes in the Studio

**Note:** Yalc will modify your studio package.json when linking; remember to revert it when you are done testing.
You should also put `.yalc` and `yalc.lock` into `.gitignore`.

When you are done testing, you can run

```
npx yalc remove <your-plugin-package> && yarn install
```

to restore the version in `package.json`.

### Link-watch configuration

This command can be configured using `sanityPlugin.linkWatch` in package.json:

```json5
{
  sanityPlugin: {
    linkWatch: {
      // command to run when content in linkWatch.folder changes
      command: 'npm run watch',
      // file extensions to watch for changes in the linkWatch.folder
      extensions: 'js,png,svg,gif,jpeg,css',
    },
  },
}
```

### Why use yalc?

See the [FAQ](#faq).

## Publishing a plugin

**Note:** If you're writing a plugin that is only useful for yourself or your company,
you might want to develop the plugin directly in the Studio (saves you from having to publish at all, and has improved hot-reload dev experience).

If the plugin is shared across multiple "private" studios: register an organization on npm and make sure your module is
[prefixed with the organization scope](https://docs.npmjs.com/creating-and-publishing-private-packages), eg `@your-company/plugin-name`.

Also; you cannot easily remove modules/versions from npm once published.
Take a good look at your `package.json` to see that the fields in there makes sense to you,
and make sure there are no "secrets" (authorization tokens, API keys or similar) in the plugin directory -
any files within folders defined in the `files` field inside `package.json` will be included with your module.

When you're ready to publish, run `npm publish` (or `yarn publish` if you prefer).
The `prepublishOnly` task should kick in and compile the source files, then verify the built output to ensure it looks good.

If you have not published any modules to npm before, you will be asked to create a user first.

For an opinionated template for publication based on semantic-release, see [semver-workflow preset](docs/semver-workflow.md)

## FAQ

#### Q: Do I _have_ to use this for developing Sanity plugins?

**A:** Absolutely not! Make sure your Sanity plugin is ES6-compatible.
This package was created to make it easier to set up the build toolchain and prevent common mistakes.

If you know what you're doing and don't like any magic, roll your own thing! :)

#### Q: Why use yalc?

npm link & yarn link unfortunately can easily break the [rules of hooks](https://reactjs.org/docs/hooks-rules.html) due
to the way packages are resolved using symlinks.

Yalc bypass this problem as it more closely resembles installing a dependency as normal.

#### Q: Do I have to use yalc?

**A:** No!

Feel free to use any variation of `npm link` or `yarn link` alongside `npm run watch` for testing,
but beware that if you get errors from React along the lines of

```
Error: Invalid hook call. Hooks can only be called inside of the body of a function component.
This could happen for one of the following reasons:
- You might have mismatching versions of React and the renderer (such as React DOM)
- You might be breaking the Rules of Hooks
- You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.
```

you probably have to revert to using yalc, or use `npm pack` + and install the resulting tzg-file.

### Q: What appended with the Parcel recommendation?

At the time of writing (Nov 2022) the latest version of parcel (2.7) failed to build Sanity plugins.
The previous version (2.6) did not work with the latest version of TypeScript.
Pinning these versions was confusing and caused issues.

We also saw issues with modules using nested async imports.

As such, we decided to standardize plugins on the same build-tool used by Sanity studio, [@sanity/pkg-utils](https://github.com/sanity-io/pkg-utils#sanitypkg-utils).

#### Q: Why use @sanity/pkg-utils?

[@sanity/pkg-utils](https://github.com/sanity-io/pkg-utils#sanitypkg-utils) is the build tool used to build the `sanity`
package. It is based on esbuild and rollup and sports an array of validation to ensure that package.json can build
both commonjs and ems packages that can be used in a variety of js runtimes.

Using this internal tool for plugins allows Sanity to more quickly address common build-related issues with plugins,
and aims to standardize how this is done thought the community.

#### Q: Can I use another build tool or change @sanity/pkg-utils configuration?

**A:** Yes!

Feel free to make any changes to `package.config.ts` as is needed.
`@sanity/plugin-sdk verify-package` output is only recommendations for defaults that has been tested to work in Sanity Studio.
Your plugin may have other needs.

You are also free to not use @sanity/pkg-utils at all; simply change your package.json build script, and disable any verification-steps
you don't care for with `sanityPlugin.verifyPackage`.

#### Q: Why multiple `tsconfig*.json` files?

After running `plugin-kit init` you will get these tsconfig files:

- `tsconfig.json` used by the IDE (this typically includes test files)
- `tsconfig.dist.json` used by the build system, and ignores test files
- `tsconfig.settings.json` with shared settings between tsconfig.json and tsconfig.dist.json

This configuration allows for type-checking you scripts and tests, and not only the distribution files. When building the scripts and test files will not be included in the npm package distribution.

## CLI Help

```sh
$ npx @sanity/plugin-kit@latest --help

Usage
  $ plugin-kit [--help] [--debug] <command> [<args>]

  These are common commands used in various situations:

    init            Create a new Sanity plugin
    verify-package  Verify that a Sanity plugin follows plugin-kit conventions
    inject          Inject plugin-kit compatible package config into an existing plugin directory
    link-watch      Recompile plugin automatically on changes and push to yalc
    version         Show the version of ${cliName} currently installed

  Options
    --silent      Do not print info and warning messages
    --verbose     Log everything. This option conflicts with --silent
    --debug       Print stack trace on errors
    --version     Output the version number
    --help        Output usage information

  Examples
    # Init a new plugin
    $ plugin-kit init

    # Verify that a Sanity plugin follows plugin-kit conventions
    $ plugin-kit verify-package
```

## Configuration reference

Provide a sanityPlugin config in package.json (defaults shown):

```json
{
  "sanityPlugin": {
    "linkWatch": {
      "command": "npm run watch",
      "extensions": "js,png,svg,gif,jpeg,css"
    },
    "verifyPackage": {
      "packageName": true,
      "esmOnly": true,
      "tsconfig": true,
      "deprecatedDependencies": true,
      "babelConfig": true,
      "scripts": true,
      "pkg-utils": true,
      "nodeEngine": true,
      "peerDependencies": true,
      "sanityPackages": true,
      "srcIndex": true,
      "bannedFiles": true,
      "oxfmt": true,
      "oxlint": true
    }
  }
}
```

`studio` is `"v6-v7"` unless set to `"v7"`; see [Studio target](#supporting-studio-v6-and-v7).

Set `esmOnly` to `false` to allow CommonJS interop (a `require` export condition, or top-level
`main`/`module` fields). This is discouraged: plugins target Sanity Studio, which is pure ESM, and
shipping a parallel CJS build can have unintended side-effects. The supported Node.js versions handle
`require(esm)`, so a single published format keeps two copies of the plugin's code out of the module
tree, avoiding bundle bloat and slower builds.

## License

MIT © [Espen Hovlandsdal](https://espen.codes/) and [Sanity.io](https://www.sanity.io/)

## Development

### Test in another package

In one shell, run

```sh
npm link
npm run watch
```

In the package where you want to test plugin kit, run:

```sh
npm link @sanity/plugin-kit
```

Now you can run commands:

```
npx @sanity/plugin-kit@latest verify-package
```

or use them in package.json scripts:

```
"verify": "plugin-kit verify-package"
```

### Integration tests

```sh
npm run test
```

### Run a single test-file

```sh
npm run test -- test/verify-package.test.ts
```

### Update snapshots for a test

```sh
npm run test -- test/verify-package.test.ts --snapshot
```

## Develop plugin-kit

### Release new version

Run the ["CI & Release" workflow](https://github.com/sanity-io/plugin-kit/actions).
Make sure to select the main branch and check "Release new version".

Semantic release will only release on configured branches, so it is safe to run release on any branch.
