# @sanity/plugin-kit

## 12.4.0

### Minor Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update the `oxfmt`, `oxlint` and `stylelint` peer dependencies to `^0.85.0`, `^1.100.0` and `^18.3.0`, and the shared stylelint preset to `stylelint-config-recommended` 19, which needs stylelint 18 and Node.js `^22.22.2 || ^24.15.0 || >=26`. Also updates `@oxlint/plugins`, `concurrently`, `execa`, `inquirer` and `nodemon`.

## 12.3.0

### Minor Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - The README that `init` and `inject` write now opens with a badge for each Sanity Studio major the plugin's `sanity` peer range allows, v6 then v7, which links to the plugin's page on that major's report (such as https://are-we-v7-yet.sanity.dev) and shows whether its latest release supports it.

## 12.2.0

### Minor Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add the `plugin-kit/sanity-studio-plugin-keyword` lint rule, on in the shared `@sanity/plugin-kit/oxlint` config, which requires `sanity-studio-plugin` in the package.json `keywords` of a published (not `private`) package. Turn it off with `'plugin-kit/sanity-studio-plugin-keyword': 'off'` in the `rules` of `oxlint.config.ts`. `init` and `inject` now add `sanity-studio-plugin` to the package.json `keywords`.

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 12.1.0

### Minor Changes

- [#2547](https://github.com/sanity-io/plugins/pull/2547) [`610e060`](https://github.com/sanity-io/plugins/commit/610e0603e826db7a50dc26f7becdea75dd7ad83d) Thanks [@stipsan](https://github.com/stipsan)! - `plugin-kit/studio-v7-exports` reads the Studio v7 export changes from the `lib/export-changes.json` that the plugin's `sanity` ships, and never fetches anything. It only reports once the plugin has a `sanity` that ships the file (sanity 7.0.0 and later): with Studio v6 installed, it reports nothing. A moved export that no Studio v6 release exports at its new path is reported instead of rewritten while the plugin supports v6.

- [#2556](https://github.com/sanity-io/plugins/pull/2556) [`ca30bad`](https://github.com/sanity-io/plugins/commit/ca30bad26dcc666c31e3575c2232db34894efd5d) Thanks [@stipsan](https://github.com/stipsan)! - `verify-package` checks that `@sanity/types`, `groq` and the other packages sanity publishes with every release (`@sanity/access-ui`, `@sanity/diff`, `@sanity/mutator`, `@sanity/schema`, `@sanity/util`, `@sanity/validation` and `@sanity/vision`) range from the same floor as the plugin's `sanity` peer, in `dependencies`, `devDependencies` and `peerDependencies`: the v6 floor for a plugin that supports Studio v6 and v7, the v7 floor for a Studio v7 only plugin. A Studio on that floor then shares its copy instead of installing another one for the plugin. `init` and `inject` write `^6.27.0 || ^7.0.0` for the ones a plugin lists, or `^7.0.0` with `"sanityPlugin": {"studio": "v7"}`. Turn the check off with `"sanityPlugin": {"verifyPackage": {"sanityPackages": false}}`.

## 12.0.0

### Major Changes

- [#2498](https://github.com/sanity-io/plugins/pull/2498) [`4fdf2af`](https://github.com/sanity-io/plugins/commit/4fdf2af46e0723ce492f1f40b09634ef08393ed5) Thanks [@stipsan](https://github.com/stipsan)! - Check plugins against Studio v6 and v7.
  
  `verify-package`, which runs in the plugin's `build` script, checks the plugin against the Studio majors it supports, set with `sanityPlugin.studio` in package.json: `"v6-v7"`, the default, or `"v7"`. A build that passed before now fails when:
  
  - a `react`, `react-dom` or `styled-components` peer range differs from the target's (`^19.2.2`, `^19.2.2` and `^6.1.15` for `v6-v7`; `^19.3.1`, `^19.3.1` and `^6.7.0` for `v7`), or one of them is in `dependencies`;
  - the `sanity` peer range does not allow Studio v7 and some Studio v6 floor (for `v6-v7`), or is not `^7.0.0-0` (for `v7`);
  - `engines.node` is not `>=24.11` for `v7`;
  - an `exports` target is a `.cjs` file.
  
  The shared oxlint config turns on two rules:
  
  - `plugin-kit/sanity-ui-dependency` reports an import of `@sanity/ui`, or of an npm alias of it, unless the package lists it in `dependencies`.
  - `plugin-kit/sanity-ui-styles` requires every entrypoint that uses `@sanity/ui` v4 or v5 to import its stylesheet. `--fix` adds the import.
  
  To opt out, set `"sanityPlugin": {"studio": "v7"}` for a Studio v7 only plugin, turn a `verify-package` check off with `"sanityPlugin": {"verifyPackage": {"peerDependencies": false}}` (or `"esmOnly": false`), and turn a rule off with `'plugin-kit/sanity-ui-styles': 'off'` in `oxlint.config.ts`.
  
  `plugin-kit/studio-v7-exports` is experimental and off until a plugin turns it on with `'plugin-kit/studio-v7-exports': 'error'`. It reports imports of `sanity` exports that Studio v7 moves, removes or makes `@internal`, and imports whose new path needs a later Studio v6 than the plugin's `sanity` peer range allows. `--fix` rewrites a moved import when that floor has the new path. Experimental: try it early by turning it on. Its results are not authoritative yet: it is built on sanity releases that are not stable (6.28.0 and v7), so it can be slightly wrong, and a finding is a prompt to look, not a verdict. Its behaviour may change once 6.28.0 is published and once v7 is stable.
  
  `init` and `inject` now write `react` and `react-dom` `^19.2.2` and `styled-components` `^6.1.15` peers, the ranges Studio v6 declares, instead of `^18` and `^5.2`.

### Patch Changes

- [#2503](https://github.com/sanity-io/plugins/pull/2503) [`70f8ef8`](https://github.com/sanity-io/plugins/commit/70f8ef86aabb38aad8731fb14d396c91aba98d26) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update linters

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

- [#2528](https://github.com/sanity-io/plugins/pull/2528) [`dcdd4bf`](https://github.com/sanity-io/plugins/commit/dcdd4bf593a6babfbd7e1e52115440219229c8c2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update the Studio v7 export changes that `plugin-kit/studio-v7-exports` checks imports against

## 11.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 10.1.1

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 10.1.0

### Minor Changes

- [#2202](https://github.com/sanity-io/plugins/pull/2202) [`f9f61af`](https://github.com/sanity-io/plugins/commit/f9f61afdf3c13234490a67b709f9a0d4bf92b421) Thanks [@stipsan](https://github.com/stipsan)! - Adds an oxlint JS plugin, exported as `@sanity/plugin-kit/oxlint-plugin`, with the rule `plugin-kit/no-css-module-default-import`. It reports `import styles from './X.module.css'`, since Lightning CSS can only tree-shake a CSS module through `import * as styles` or named imports, and `oxlint --fix` rewrites a lone default import to the namespace import. The shared `@sanity/plugin-kit/oxlint` config loads the plugin and turns the rule on.

- [#2202](https://github.com/sanity-io/plugins/pull/2202) [`f9f61af`](https://github.com/sanity-io/plugins/commit/f9f61afdf3c13234490a67b709f9a0d4bf92b421) Thanks [@stipsan](https://github.com/stipsan)! - Adds a shared stylelint config, exported as `@sanity/plugin-kit/stylelint`: `stylelint-config-recommended` plus `stylelint-config-css-modules`, with the one formatting rule the latter brings along turned off since formatting is oxfmt's job. Both configs are dependencies of the plugin-kit, so a plugin only installs `stylelint` and re-exports the preset from a `stylelint.config.mjs` (`.mjs`, because stylelint loads TypeScript configs through the TypeScript compiler API, which TypeScript 7 no longer ships).

## 10.0.15

### Patch Changes

- [#2076](https://github.com/sanity-io/plugins/pull/2076) [`9ea0a4f`](https://github.com/sanity-io/plugins/commit/9ea0a4f063843d0fdecec8e9613e01fff325c607) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Require `"jsx": "react-jsx"` instead of `"jsx": "preserve"` in `verify-package`'s tsconfig check and in the `tsconfig.settings.json` generated by `init`. With `@sanity/pkg-utils` v12 the tsconfig `jsx` option controls the emitted JavaScript, so `preserve` left raw JSX in `dist/*.js` that Studio could not load. Existing plugins should update `compilerOptions.jsx` to `"react-jsx"`.

## 10.0.14

### Patch Changes

- [#2176](https://github.com/sanity-io/plugins/pull/2176) [`e137301`](https://github.com/sanity-io/plugins/commit/e13730102a1711eba3eec87522bfe746494f2abe) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxfmt to ^0.73.0

## 10.0.13

### Patch Changes

- [#2136](https://github.com/sanity-io/plugins/pull/2136) [`0dd70b8`](https://github.com/sanity-io/plugins/commit/0dd70b83b0e7c50a2d72983d2eea43220904b553) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxfmt to ^0.72.0

- [#2138](https://github.com/sanity-io/plugins/pull/2138) [`8578d29`](https://github.com/sanity-io/plugins/commit/8578d29846d5464708198ac62ab1cd747a917d7a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/pkg-utils to v13

## 10.0.12

### Patch Changes

- [#2121](https://github.com/sanity-io/plugins/pull/2121) [`408048b`](https://github.com/sanity-io/plugins/commit/408048babce5791d2e4433a0c73f658b9bd74994) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint-tsgolint to ^7.0.2003

## 10.0.11

### Patch Changes

- [#2047](https://github.com/sanity-io/plugins/pull/2047) [`89bbaf7`](https://github.com/sanity-io/plugins/commit/89bbaf789d9bc5d48a1c0396d1b27dffea1ceab1) Thanks [@stipsan](https://github.com/stipsan)! - Update the optional `oxfmt` peer dependency to ^0.71.0

- [#2047](https://github.com/sanity-io/plugins/pull/2047) [`89bbaf7`](https://github.com/sanity-io/plugins/commit/89bbaf789d9bc5d48a1c0396d1b27dffea1ceab1) Thanks [@stipsan](https://github.com/stipsan)! - The `@sanity/plugin-kit/oxfmt` preset no longer formats `.changeset/*.md` files with double quotes, so their frontmatter gets single quotes like the rest of your code. Changesets 3 formats the changesets it writes with oxfmt when it finds your `oxfmt.config.ts`, or when `.changeset/config.json` sets `"format": "oxfmt"`, so they come out the same way.

## 10.0.10

### Patch Changes

- [#1989](https://github.com/sanity-io/plugins/pull/1989) [`a934807`](https://github.com/sanity-io/plugins/commit/a934807e4bca1b808dc301ff1540a940ee1bfad6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint to ^1.83.0

## 10.0.9

### Patch Changes

- [#1920](https://github.com/sanity-io/plugins/pull/1920) [`2741154`](https://github.com/sanity-io/plugins/commit/274115495da183550996ef226ae4775d5d7e01e1) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint to ^1.80.0

## 10.0.8

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Require `@sanity/pkg-utils` ^12.3.0, which adds the `reactCompiler.transform` option for running React Compiler on the native oxc transform (`oxc-transform-react`)

## 10.0.7

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Bump the `oxlint` peer dependency to `^1.79.0`, which ships the React Compiler-powered rules

- [#1922](https://github.com/sanity-io/plugins/pull/1922) [`22c8082`](https://github.com/sanity-io/plugins/commit/22c8082f6ecc377dd1978267d849113cd2477b49) Thanks [@stipsan](https://github.com/stipsan)! - Update the shared oxlint config for oxlint 1.79 React Compiler rule names

## 10.0.6

### Patch Changes

- [#1893](https://github.com/sanity-io/plugins/pull/1893) [`85f79d3`](https://github.com/sanity-io/plugins/commit/85f79d3f9411657b9a33f819db46f6deee6744b9) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency execa to ^10.0.1

## 10.0.5

### Patch Changes

- [#1835](https://github.com/sanity-io/plugins/pull/1835) [`c8bd954`](https://github.com/sanity-io/plugins/commit/c8bd954764e1852ed95961cc4785be80dee9996b) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxfmt to ^0.63.0

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update oxlint to ^1.78.0 and migrate the init `package.config.ts` template from deprecated `extract` to `tsdoc` for `@sanity/pkg-utils` v12

## 10.0.4

### Patch Changes

- [#1833](https://github.com/sanity-io/plugins/pull/1833) [`2442491`](https://github.com/sanity-io/plugins/commit/24424917c23a87748251a4080d78f4b59f5d0e09) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint to ^1.77.0

## 10.0.3

### Patch Changes

- [#1698](https://github.com/sanity-io/plugins/pull/1698) [`d3dedd3`](https://github.com/sanity-io/plugins/commit/d3dedd32390403abbd4f4580310f93f15d969c77) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint to ^1.76.0

- [#1779](https://github.com/sanity-io/plugins/pull/1779) [`5555795`](https://github.com/sanity-io/plugins/commit/5555795bdafe8f49f86561fb83741d400c329373) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxfmt to ^0.61.0

- [#1799](https://github.com/sanity-io/plugins/pull/1799) [`93858fc`](https://github.com/sanity-io/plugins/commit/93858fc89b84aed2fe7312bf874b1a470dd002ad) Thanks [@stipsan](https://github.com/stipsan)! - Prefer function components via `react/prefer-function-component` (with `allowErrorBoundary`) instead of banning `Component`/`PureComponent` imports

## 10.0.2

### Patch Changes

- [#1362](https://github.com/sanity-io/plugins/pull/1362) [`6c2470e`](https://github.com/sanity-io/plugins/commit/6c2470e3193830d719a783eba82b4cb9c5bdb2a6) Thanks [@stipsan](https://github.com/stipsan)! - Ban importing `Component`, `PureComponent`, and `createRef` from `react` in the shared oxlint config

## 10.0.1

### Patch Changes

- [#1758](https://github.com/sanity-io/plugins/pull/1758) [`965c25e`](https://github.com/sanity-io/plugins/commit/965c25e64243da3221742c451e2a5381dd14075a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency concurrently to ^10.0.4

## 10.0.0

### Major Changes

- [#1696](https://github.com/sanity-io/plugins/pull/1696) [`09c10da`](https://github.com/sanity-io/plugins/commit/09c10da8f0dd48691b933c5a82d724c8527beb03) Thanks [@stipsan](https://github.com/stipsan)! - **Node.js 24 or newer is now required** to run the plugin-kit CLI (`engines.node` was `>=20.19 <22 || >=22.12`). This only affects the machine running plugin-kit itself — plugins scaffolded and verified by plugin-kit still declare (and are held to) the wider `>=20.19 <22 || >=22.12` range shared with `@sanity/pkg-utils`.

  With the permissive engine range gone, the CLI dependencies previously held back are now on their latest majors: `concurrently` 10, `execa` 10 and `inquirer` 14. The CLI behaves the same as before, apart from `link-watch` output now being prefixed with an automatic color (concurrently 10's new default).

  Also drops several dependencies in favor of Node.js 24 built-ins and small local helpers:

  - `chalk` → `util.styleText`
  - `get-it` → native `fetch`
  - `git-remote-origin-url` → `execa` + `git config`
  - `github-url-to-object` → local URL/scp parser
  - `xdg-basedir` → `os.homedir()` / `XDG_CONFIG_HOME`
  - `email-validator` → lightweight local check
  - `p-props` → `Promise.all` + `Object.fromEntries`
  - `outdent` → local tagged-template helper

  Also fixes `init` reporting a failed dependency install as an unhandled CLI error instead of the intended "Failed to install dependencies, try manually running `npm install`" hint.

## 9.0.3

### Patch Changes

- [#1707](https://github.com/sanity-io/plugins/pull/1707) [`5eb902e`](https://github.com/sanity-io/plugins/commit/5eb902e0bca64962bd284c7675e9e9704ea372bd) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade oxlint to ^1.75.0 and oxlint-tsgolint to ^7.0.2001

## 9.0.2

### Patch Changes

- [#1687](https://github.com/sanity-io/plugins/pull/1687) [`96830b8`](https://github.com/sanity-io/plugins/commit/96830b800b5e20a34f8def189488aae26a2f92ae) Thanks [@stipsan](https://github.com/stipsan)! - Update CLI dependencies to their latest majors: `chalk` 5, `concurrently` 9, `execa` 9, `git-remote-origin-url` 4, `inquirer` 12, `meow` 14, `p-props` 6, `xdg-basedir` 5 and `nodemon` 3.1.14. The CLI behaves the same as before, and its installed footprint shrinks noticeably (the new majors drop many transitive dependencies). `concurrently` 10, `execa` 10 and `inquirer` 13+ are intentionally held back for now, as they require Node.js versions newer than plugin-kit's supported range.

## 9.0.1

### Patch Changes

- [#1675](https://github.com/sanity-io/plugins/pull/1675) [`fc35ac5`](https://github.com/sanity-io/plugins/commit/fc35ac56bd69aa0d68a6d1aacb04699fd942ce95) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency get-it to ^9.2.0

## 9.0.0

### Major Changes

- [#1588](https://github.com/sanity-io/plugins/pull/1588) [`f64af98`](https://github.com/sanity-io/plugins/commit/f64af98e9eed4b6f9c0f3f0ffcfe6702ae329a68) Thanks [@stipsan](https://github.com/stipsan)! - Remove Sanity Studio v2 upgrade and compatibility tooling

  `verify-studio` is removed. `verify-package` no longer checks for leftover v2 shims (`@sanity/incompatible-plugin`, `v2-incompatible.js`, `sanity.json` parts), obsolete `@sanity/*` package dependencies, or `part:`/`config:` imports. Package verification now focuses on current plugin-kit conventions for modern Studio plugins.

## 8.0.1

### Patch Changes

- [#1599](https://github.com/sanity-io/plugins/pull/1599) [`f9cb255`](https://github.com/sanity-io/plugins/commit/f9cb25577a4c412926eced32521c89f9a8a6aabb) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxfmt to ^0.59.0

- [#1603](https://github.com/sanity-io/plugins/pull/1603) [`bfd5a92`](https://github.com/sanity-io/plugins/commit/bfd5a9268e11a20ac8c8aace8d30738e1cf0b984) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxlint to ^1.74.0

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

- [#1604](https://github.com/sanity-io/plugins/pull/1604) [`f170525`](https://github.com/sanity-io/plugins/commit/f1705254eb6b25d4ebd6c738f43d8f1cdd7e5290) Thanks [@stipsan](https://github.com/stipsan)! - Move `turbo/**/*.hbs` oxfmt ignore pattern from the shared preset to the monorepo root config

## 8.0.0

### Major Changes

- [#1565](https://github.com/sanity-io/plugins/pull/1565) [`67f4292`](https://github.com/sanity-io/plugins/commit/67f429241412fba5128fa971acf807762847b696) Thanks [@stipsan](https://github.com/stipsan)! - Replace prettier with [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) and eslint with [oxlint](https://oxc.rs/docs/guide/usage/linter.html)

  plugin-kit now ships shared formatter and linter configs:

  - `@sanity/plugin-kit/oxfmt`: an oxfmt preset. Re-export it from an `oxfmt.config.ts` next to the `package.json` that runs oxfmt (the workspace root in a monorepo, otherwise the plugin directory):

    ```ts
    export {default} from '@sanity/plugin-kit/oxfmt'
    ```

  - `@sanity/plugin-kit/oxlint`: an oxlint config with type-aware rules and TypeScript type checking enabled (via oxlint-tsgolint) and warnings treated as errors. Re-export it from an `oxlint.config.ts` in the same location (or [extend it](https://oxc.rs/docs/guide/usage/linter/config.html#extend-shared-configs) with `defineConfig({extends: [...]})` to customize):

    ```ts
    export {default} from '@sanity/plugin-kit/oxlint'
    ```

  Breaking changes:

  - `init` and `inject` scaffold oxfmt and oxlint (`oxfmt.config.ts` and `oxlint.config.ts`, `oxfmt`/`oxlint`/`oxlint-tsgolint` devDependencies, `format: "oxfmt"` and `lint: "oxlint"` scripts) instead of prettier and eslint. The `--no-prettier` flag is now `--no-oxfmt`, `--no-eslint` is now `--no-oxlint`, and the prettier/eslint devDependencies (`prettier`, `prettier-plugin-packagejson`, `eslint`, `eslint-config-*`, `eslint-plugin-*`, `@typescript-eslint/*`) are no longer added.
  - `verify-package` no longer runs `tsc --build` after the checks pass: oxlint type-checks as part of linting, so the `tsc` check key is gone and plugins no longer need a standalone type-check step.
  - `verify-package` replaces the duplicate-prettier/eslint-config checks with new `oxfmt` and `oxlint` checks: they verify a config using the shared plugin-kit preset/config exists in the expected location (the workspace root when a monorepo is detected, otherwise next to the plugin's `package.json` — and since oxfmt/oxlint discover nested configs, a config next to the plugin's `package.json` overrides the workspace root for that package and is validated instead when present), and fail on leftover prettier/eslint configuration with migration instructions. Disable them with `sanityPlugin.verifyPackage.oxfmt: false` / `sanityPlugin.verifyPackage.oxlint: false`.
  - The Sanity v2 imports check (the `eslintImports` key) is removed entirely from `verify-package` and `verify-studio` - plugins are no longer linted for v2-era imports. The `eslint` and `typescript` peer dependencies are gone (`oxfmt` and `oxlint` are peers instead, and — unlike `@sanity/pkg-utils` — both are optional peers, since plugin-kit only needs them installed when the corresponding `verify-package` check is enabled).
  - The `semver-workflow` preset's lint-staged config now runs oxfmt and oxlint (instead of eslint and `tsc --build`), and the scaffolded `lint-staged.config.js` / `commitlint.config.js` use ESM (`export default`) to match the plugin's `"type": "module"` and the shared oxlint config's `import/no-commonjs` rule.

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 7.0.2

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 7.0.1

### Patch Changes

- [#1531](https://github.com/sanity-io/plugins/pull/1531) [`402cefa`](https://github.com/sanity-io/plugins/commit/402cefa43d5b3d6468ac54f827cb6cbd6d447789) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency typescript to v7

- [#1561](https://github.com/sanity-io/plugins/pull/1561) [`f310d68`](https://github.com/sanity-io/plugins/commit/f310d6815ba55fc9be1c119532822d8e89035548) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Fix `verify-package`/`verify-studio` import checks to fall back when `@typescript-eslint` fails to load with TypeScript 7.

## 7.0.0

### Major Changes

- [#1554](https://github.com/sanity-io/plugins/pull/1554) [`19d2b9b`](https://github.com/sanity-io/plugins/commit/19d2b9ba3bb910edc0134797812a074602974eb5) Thanks [@stipsan](https://github.com/stipsan)! - feat: support TypeScript 7 (the Go-native compiler), require TypeScript 6 or later

  **BREAKING**: the `typescript` peer dependency range is now `6.x || 7.x` — TypeScript 5.x is no longer supported. TypeScript 7 is not required yet, but 6.0 is the new minimum.

  The JS compiler API (used by `verify-package` and `verify-studio` to parse `tsconfig.json`) is now always loaded from the official [`@typescript/typescript6`](https://www.npmjs.com/package/@typescript/typescript6) compat package (a regular dependency), since TypeScript 7 no longer ships it. The installed `typescript` peer no longer affects tsconfig parsing and is only used to run `tsc --build`.

  `plugin-kit init` now scaffolds `typescript` at the latest 6.x instead of `latest`. This fixes scaffolding, which broke when TypeScript 7 became `latest` on npm: the scaffolded ESLint toolchain (`@typescript-eslint` v8) declares a `typescript` peer range that excludes 7.x, so the initial `npm install` failed with a peer dependency conflict.

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- [#1546](https://github.com/sanity-io/plugins/pull/1546) [`73057b2`](https://github.com/sanity-io/plugins/commit/73057b2c9335ccd841b1c8a181662e09c4f00813) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency get-it to ^9.1.0

- [#1548](https://github.com/sanity-io/plugins/pull/1548) [`814e19b`](https://github.com/sanity-io/plugins/commit/814e19b017b4e9318233a659ce882ffafa0c1061) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update linters

## 6.0.4

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior of the CLI. `@sanity/pkg-utils` remains a peer dependency, resolved from the plugin under verification at runtime.

## 6.0.3

### Patch Changes

- [#1474](https://github.com/sanity-io/plugins/pull/1474) [`555ef6e`](https://github.com/sanity-io/plugins/commit/555ef6e1de0a3ae72bc584f5755c0bd325db1303) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency typescript to v6

## 6.0.2

### Patch Changes

- [#1466](https://github.com/sanity-io/plugins/pull/1466) [`dcdfd1e`](https://github.com/sanity-io/plugins/commit/dcdfd1ecc508b6c6c9b8a7310dc7884bef4b259c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update linters

## 6.0.1

### Patch Changes

- [#1438](https://github.com/sanity-io/plugins/pull/1438) [`bc619dc`](https://github.com/sanity-io/plugins/commit/bc619dcde1a1e0a2778f865abde5eeea1862efd3) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update linters

## 6.0.0

### Major Changes

- [#1353](https://github.com/sanity-io/plugins/pull/1353) [`5ff7063`](https://github.com/sanity-io/plugins/commit/5ff70639f75bce2a4d7ef88aa2ec03d82cae4acc) Thanks [@stipsan](https://github.com/stipsan)! - Remove `@sanity/incompatible-plugin` from scaffolding and detect leftover usage

  `init` and `inject` no longer add the `@sanity/incompatible-plugin` dependency or scaffold the `sanity.json` and `v2-incompatible.js` Sanity Studio v2 compatibility shim. `verify-package` now fails when it detects that a plugin still ships the shim (dependency, `v2-incompatible.js`, or a `sanity.json` referencing it) and explains how to remove it. The `sanityPlugin.verifyPackage.sanityV2Json` config option has been renamed to `incompatiblePlugin`.

- [#1351](https://github.com/sanity-io/plugins/pull/1351) [`7078a73`](https://github.com/sanity-io/plugins/commit/7078a73c81832e3fc5947c072fe00c8fc397795f) Thanks [@stipsan](https://github.com/stipsan)! - Remove the deprecated `ui-workshop` preset. `@sanity/ui-workshop` is no longer maintained, so `init`/`inject` no longer accept `--preset ui-workshop`.

### Minor Changes

- [#1354](https://github.com/sanity-io/plugins/pull/1354) [`3217cf8`](https://github.com/sanity-io/plugins/commit/3217cf801b2e84f41336d6ffa097dd77289a0383) Thanks [@stipsan](https://github.com/stipsan)! - Add a `verify-package` check that bans CommonJS interop in `package.json`

  `verify-package` now flags `require` export conditions and top-level `main`/`module` fields. The plugin baseline is Sanity Studio v5+, which is pure ESM, so there is no need to publish a CommonJS build. Supporting CJS is not worth it: it can have unintended side-effects, and the Node.js versions plugin-kit supports fully handle `require(esm)`, so a single published format keeps two copies of a plugin's code out of the module tree (avoiding bundle bloat and slower builds). Disable the check with `"sanityPlugin": { "verifyPackage": { "esmOnly": false } }`.

- [#1352](https://github.com/sanity-io/plugins/pull/1352) [`2bae6e5`](https://github.com/sanity-io/plugins/commit/2bae6e5c958d7b90449a13a9ef57ea45f831a454) Thanks [@stipsan](https://github.com/stipsan)! - Add a `verify-package` check that bans `src` from the package.json `files` array, and stop including `src` in the `files` array generated by `init`. Disable it with `sanityPlugin.verifyPackage.bannedFiles: false`.

### Patch Changes

- [#1340](https://github.com/sanity-io/plugins/pull/1340) [`b3c4cc6`](https://github.com/sanity-io/plugins/commit/b3c4cc619bc685fe857c8dfe2a927e690ff2b38a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency get-it to v9

- [#1341](https://github.com/sanity-io/plugins/pull/1341) [`34c2c6f`](https://github.com/sanity-io/plugins/commit/34c2c6fe9ab79534025ddf4e2b40f40ca053e842) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency get-latest-version to v6

- [#1354](https://github.com/sanity-io/plugins/pull/1354) [`3217cf8`](https://github.com/sanity-io/plugins/commit/3217cf801b2e84f41336d6ffa097dd77289a0383) Thanks [@stipsan](https://github.com/stipsan)! - Scaffold the `sanity` peer dependency as `^5 || ^6.0.0-0`

  `init` and `inject` previously forced a stale `sanity` peer dependency range of `^3` onto generated plugins. They now declare `sanity` as `^5 || ^6.0.0-0`, matching the current plugin baseline.

- [#1359](https://github.com/sanity-io/plugins/pull/1359) [`c68af26`](https://github.com/sanity-io/plugins/commit/c68af26ead79dc2f973dd9ec41ae897daa4f2363) Thanks [@stipsan](https://github.com/stipsan)! - Replace `@ts-expect-error` suppressions with proper type definitions for package validation and license selection dependencies

## 5.0.3

### Patch Changes

- [`953cbf5`](https://github.com/sanity-io/plugins/commit/953cbf5c06d7c8a5191ee8534fa0d871b8f7cf0c) Thanks [@stipsan](https://github.com/stipsan)! - Use type-only imports for type references to satisfy `verbatimModuleSyntax`

## 5.0.2

### Patch Changes

- [#1331](https://github.com/sanity-io/plugins/pull/1331) [`a32af06`](https://github.com/sanity-io/plugins/commit/a32af0671a5993c2efc414a84b1c4ace62f16c15) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency validate-npm-package-name to ^5.0.1

- [#1120](https://github.com/sanity-io/plugins/pull/1120) [`05863d9`](https://github.com/sanity-io/plugins/commit/05863d99e2e19de98783cb2bf942c30c2ac1b759) Thanks [@stipsan](https://github.com/stipsan)! - Fix CLI command name in messages, plus typos and a redundant tsconfig read

  - Correct `binname` to `plugin-kit` so the `version`/`link-watch` help text and the missing-`sanity.json` error suggest the executable that is actually installed
  - Remove a stray apostrophe from the `verify-package --single` fail-fast hint so it can be copy-pasted as-is
  - Fix user-facing typos in CLI help and error messages ("promt" → "prompt", "exsists" → "exists", "Typescript" → "TypeScript")
  - Parse the tsconfig file once in `readTSConfig` instead of reading it twice

## 5.0.1

### Patch Changes

- [#1202](https://github.com/sanity-io/plugins/pull/1202) [`d95117b`](https://github.com/sanity-io/plugins/commit/d95117b7a728febf6580924189b438af006c1c04) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency get-it to ^8.8.0

## 5.0.0

### Major Changes

- [#979](https://github.com/sanity-io/plugins/pull/979) [`cbc58a8`](https://github.com/sanity-io/plugins/commit/cbc58a89c17fb67c62d39356c7572202bed6100a) Thanks [@rexxars](https://github.com/rexxars), [@snorrees](https://github.com/snorrees), [@stipsan](https://github.com/stipsan), [@mariuslundgard](https://github.com/mariuslundgard), [@hdoro](https://github.com/hdoro), [@nkgentile](https://github.com/nkgentile), [@runeb](https://github.com/runeb), [@dorelljames](https://github.com/dorelljames), [@geball](https://github.com/geball), [@rcmaples](https://github.com/rcmaples)! - Port @sanity/plugin-kit to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM. The `plugin-kit` CLI is unaffected, but Node API consumers must import the package from an ES module
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=18)
  - **Plugins must be ESM**: `verify-package` now hard-fails (non-configurable) unless the plugin's `package.json` declares `"type": "module"`. CommonJS plugins are no longer supported
  - **`@sanity/pkg-utils` is now a peer dependency** (was a direct dependency). plugin-kit loads `package.config.ts` through the plugin's own `@sanity/pkg-utils` install, and `verify-package` requires `@sanity/pkg-utils` v10 or newer
  - **`typescript` is now a peer dependency** (`5.8.x || 5.9.x || 6.0.x`) instead of a direct dependency, matching how `@sanity/pkg-utils` declares it
  - **`cliEntry()` signature change**: The unused `autoExit` parameter has been removed; the new signature is `cliEntry(argv)`
  - **`init` always generates `package.config.ts`** (instead of `package.config.ts`/`.js`/`.mts`/`.mjs`) and scaffolds plugins as ESM (`"type": "module"`) with ESM-only `exports`
  - **Generated plugins require Node.js `>=20.19 <22 || >=22.12`** (was `>=18`), matching `@sanity/pkg-utils`. `verify-package` validates this `engines.node` range

  Other changes:

  - `verify-package`, `verify-studio`, `inject`, and `link-watch` load `package.config` files with `loadConfig` from the plugin's `@sanity/pkg-utils` peer (replacing the previous jiti-based loader), so the config is parsed with the exact pkg-utils version the plugin builds with
  - CLI help and error text now refer to the command as `plugin-kit` (previously `sanity-plugin` in some messages); the npm bin is unchanged
  - `init` now adds a `@public` release tag to the generated plugin source, so `pkg-utils build --strict` passes even when the config's relaxed `extract.rules` are not picked up

## [4.0.20](https://github.com/sanity-io/plugin-kit/compare/v4.0.19...v4.0.20) (2025-10-17)

### Bug Fixes

- remove v3 banner notice ([b7f5884](https://github.com/sanity-io/plugin-kit/commit/b7f58848b49b239818fba740dab3d9e5427eb4d5))

## [4.0.19](https://github.com/sanity-io/plugin-kit/compare/v4.0.18...v4.0.19) (2024-12-18)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.10.9 ([#272](https://github.com/sanity-io/plugin-kit/issues/272)) ([5025a0a](https://github.com/sanity-io/plugin-kit/commit/5025a0a9c7fc2e2a3ceb5469cdb492fc0a1c2223))
- **deps:** Update dependency @sanity/pkg-utils to v6.11.2 ([#276](https://github.com/sanity-io/plugin-kit/issues/276)) ([d09ca13](https://github.com/sanity-io/plugin-kit/commit/d09ca13ef74231cf37d5ede7759d34f5d0b8cd82))
- **deps:** Update dependency @sanity/pkg-utils to v6.12.1 ([#279](https://github.com/sanity-io/plugin-kit/issues/279)) ([c5c4405](https://github.com/sanity-io/plugin-kit/commit/c5c440512b3cb16a42932bc2d0274666f97fd44a))

## [4.0.18](https://github.com/sanity-io/plugin-kit/compare/v4.0.17...v4.0.18) (2024-08-01)

### Bug Fixes

- adjust locked `styled-components` version ([06cd611](https://github.com/sanity-io/plugin-kit/commit/06cd6115b366bdd4b7e9e090c2cec42a80fec99f))
- **deps:** Update dependency @sanity/pkg-utils to v6.10.0 ([#251](https://github.com/sanity-io/plugin-kit/issues/251)) ([44a11e2](https://github.com/sanity-io/plugin-kit/commit/44a11e282350c367114e3ea4f35298aed0dffc87))
- **deps:** Update dependency @sanity/pkg-utils to v6.10.1 ([#256](https://github.com/sanity-io/plugin-kit/issues/256)) ([49174b7](https://github.com/sanity-io/plugin-kit/commit/49174b7b243d4614b5855244442194263f67ccd6))
- **deps:** Update dependency @sanity/pkg-utils to v6.10.6 ([51491a2](https://github.com/sanity-io/plugin-kit/commit/51491a278560e4df5a3fb1464f62b3043d3127f4))
- **deps:** Update dependency @sanity/pkg-utils to v6.10.7 ([#268](https://github.com/sanity-io/plugin-kit/issues/268)) ([a276906](https://github.com/sanity-io/plugin-kit/commit/a27690632362b1fe3855ca867829da0ef640bdcc))
- **deps:** Update dependency @sanity/pkg-utils to v6.9.3 ([#242](https://github.com/sanity-io/plugin-kit/issues/242)) ([faa349a](https://github.com/sanity-io/plugin-kit/commit/faa349a93fc2402598b092f24927db3b1bca2658))
- **deps:** Update dependency get-it to v8.6.0 ([#244](https://github.com/sanity-io/plugin-kit/issues/244)) ([b50622d](https://github.com/sanity-io/plugin-kit/commit/b50622db2f661b3730c2d65fefb155f55e400fe6))
- **deps:** Update dependency get-it to v8.6.1 ([#248](https://github.com/sanity-io/plugin-kit/issues/248)) ([723d07b](https://github.com/sanity-io/plugin-kit/commit/723d07bf3b6155423fa3975ab2242469dc5a6d93))
- **deps:** Update dependency get-it to v8.6.2 ([#252](https://github.com/sanity-io/plugin-kit/issues/252)) ([0bfa52e](https://github.com/sanity-io/plugin-kit/commit/0bfa52e4aa055e9d14663454418b1251585061a6))
- **deps:** Update dependency get-it to v8.6.3 ([#265](https://github.com/sanity-io/plugin-kit/issues/265)) ([9823bcc](https://github.com/sanity-io/plugin-kit/commit/9823bcc1f65fb283d0ed0f94257f9865dc0c832b))
- **deps:** Update dependency postcss to v8.4.39 ([#253](https://github.com/sanity-io/plugin-kit/issues/253)) ([aba41cd](https://github.com/sanity-io/plugin-kit/commit/aba41cdc68eb60a97cb8e2afd3714e32874921cc))
- **deps:** Update dependency postcss to v8.4.40 ([#266](https://github.com/sanity-io/plugin-kit/issues/266)) ([1d6615d](https://github.com/sanity-io/plugin-kit/commit/1d6615d1f204ebe7e26663995cb9d6c1523979c1))
- migrate husky setup ([3a38d28](https://github.com/sanity-io/plugin-kit/commit/3a38d28dfcef7ca19deaa1025f064b18a49a3d14))
- pin eslint version ([ca6ca8a](https://github.com/sanity-io/plugin-kit/commit/ca6ca8aa8d516174afd4a8bccdc826dbb6925b0c))

## [4.0.17](https://github.com/sanity-io/plugin-kit/compare/v4.0.16...v4.0.17) (2024-06-04)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.19 ([#237](https://github.com/sanity-io/plugin-kit/issues/237)) ([3fcbcc1](https://github.com/sanity-io/plugin-kit/commit/3fcbcc18b267bc1423738e4efd48f59a787c1702))
- **deps:** Update dependency @sanity/pkg-utils to v6.9.0 ([#239](https://github.com/sanity-io/plugin-kit/issues/239)) ([1501aa1](https://github.com/sanity-io/plugin-kit/commit/1501aa16db3692f70cc1b0281669d1a74725bad9))

## [4.0.16](https://github.com/sanity-io/plugin-kit/compare/v4.0.15...v4.0.16) (2024-05-24)

### Bug Fixes

- **deps:** Update dependency concurrently to v8.2.2 ([#224](https://github.com/sanity-io/plugin-kit/issues/224)) ([4826b88](https://github.com/sanity-io/plugin-kit/commit/4826b882ae4e31050e091294717c49d61b3ae197))
- **deps:** Update dependency get-it to v8.5.0 ([#226](https://github.com/sanity-io/plugin-kit/issues/226)) ([12fcb23](https://github.com/sanity-io/plugin-kit/commit/12fcb23638a6444c9e2ef5a6ce122d6699a242a5))
- **deps:** Update dependency spdx-license-ids to v3.0.18 ([#225](https://github.com/sanity-io/plugin-kit/issues/225)) ([39d0fb6](https://github.com/sanity-io/plugin-kit/commit/39d0fb62374937b714f2b390ccdd7be310e122a8))

## [4.0.15](https://github.com/sanity-io/plugin-kit/compare/v4.0.14...v4.0.15) (2024-05-23)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.18 ([#222](https://github.com/sanity-io/plugin-kit/issues/222)) ([183a4b1](https://github.com/sanity-io/plugin-kit/commit/183a4b112ece1bb74f3d3a844dda174521f4a21b))

## [4.0.14](https://github.com/sanity-io/plugin-kit/compare/v4.0.13...v4.0.14) (2024-05-21)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.17 ([#221](https://github.com/sanity-io/plugin-kit/issues/221)) ([0f5031d](https://github.com/sanity-io/plugin-kit/commit/0f5031daaf5bda8674179c8da2d0f75711f39f0b))

## [4.0.13](https://github.com/sanity-io/plugin-kit/compare/v4.0.12...v4.0.13) (2024-05-16)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.15 ([#216](https://github.com/sanity-io/plugin-kit/issues/216)) ([c98b3a1](https://github.com/sanity-io/plugin-kit/commit/c98b3a1ca328cacea049c1f5267b5db6752de940))
- **deps:** Update dependency @sanity/pkg-utils to v6.8.16 ([#219](https://github.com/sanity-io/plugin-kit/issues/219)) ([826414d](https://github.com/sanity-io/plugin-kit/commit/826414d882c274c6ed4fcf3c4764cb952e162bf4))
- **deps:** Update dependency get-it to v8.4.30 ([#217](https://github.com/sanity-io/plugin-kit/issues/217)) ([7568240](https://github.com/sanity-io/plugin-kit/commit/7568240c38c6972ce67522f9690541d53fe0f7d9))

## [4.0.12](https://github.com/sanity-io/plugin-kit/compare/v4.0.11...v4.0.12) (2024-05-13)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.14 ([#213](https://github.com/sanity-io/plugin-kit/issues/213)) ([30a9b85](https://github.com/sanity-io/plugin-kit/commit/30a9b85fcf6de60dbd817f78bf87a439788dd54e))

## [4.0.11](https://github.com/sanity-io/plugin-kit/compare/v4.0.10...v4.0.11) (2024-05-07)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.13 ([#209](https://github.com/sanity-io/plugin-kit/issues/209)) ([837388d](https://github.com/sanity-io/plugin-kit/commit/837388dd0f2d9a2964d535285cdbf13d57af1002))
- **deps:** Update dependency get-it to v8.4.29 ([#210](https://github.com/sanity-io/plugin-kit/issues/210)) ([b0ff6ae](https://github.com/sanity-io/plugin-kit/commit/b0ff6ae962f69b0acf5661b627ad0e03ba86a545))

## [4.0.10](https://github.com/sanity-io/plugin-kit/compare/v4.0.9...v4.0.10) (2024-05-05)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.11 ([#206](https://github.com/sanity-io/plugin-kit/issues/206)) ([f0770d5](https://github.com/sanity-io/plugin-kit/commit/f0770d5be1f70cb3a8adaa85769d7dc88cb457a2))
- **deps:** Update dependency get-it to v8.4.28 ([#207](https://github.com/sanity-io/plugin-kit/issues/207)) ([753d533](https://github.com/sanity-io/plugin-kit/commit/753d5337b600a7123228b2de027860428576c573))

## [4.0.9](https://github.com/sanity-io/plugin-kit/compare/v4.0.8...v4.0.9) (2024-05-02)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.10 ([#204](https://github.com/sanity-io/plugin-kit/issues/204)) ([1f65956](https://github.com/sanity-io/plugin-kit/commit/1f659568b0ed73a2262fccc47308595e3550b9d2))
- **deps:** Update dependency @sanity/pkg-utils to v6.8.9 ([#202](https://github.com/sanity-io/plugin-kit/issues/202)) ([11527de](https://github.com/sanity-io/plugin-kit/commit/11527dee6f22d238fd07dd3860226c6ebb2dae32))

## [4.0.8](https://github.com/sanity-io/plugin-kit/compare/v4.0.7...v4.0.8) (2024-04-29)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.7 ([#197](https://github.com/sanity-io/plugin-kit/issues/197)) ([5483253](https://github.com/sanity-io/plugin-kit/commit/5483253a7acd1498b31182c4939cfd4ad2f0df40))
- **deps:** Update dependency @sanity/pkg-utils to v6.8.8 ([#200](https://github.com/sanity-io/plugin-kit/issues/200)) ([b91042b](https://github.com/sanity-io/plugin-kit/commit/b91042bc25cde5af950b43716b2949bdf7028866))

## [4.0.7](https://github.com/sanity-io/plugin-kit/compare/v4.0.6...v4.0.7) (2024-04-25)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.6 ([#194](https://github.com/sanity-io/plugin-kit/issues/194)) ([5c94dd7](https://github.com/sanity-io/plugin-kit/commit/5c94dd7128a160fa79de2492aea32c2ee9967efd))

## [4.0.6](https://github.com/sanity-io/plugin-kit/compare/v4.0.5...v4.0.6) (2024-04-23)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.8.1 ([#187](https://github.com/sanity-io/plugin-kit/issues/187)) ([6e2c3e9](https://github.com/sanity-io/plugin-kit/commit/6e2c3e9a47ebecaca3a737b1e3ddca892e6271c4))
- **deps:** Update dependency @sanity/pkg-utils to v6.8.3 ([#190](https://github.com/sanity-io/plugin-kit/issues/190)) ([965c2eb](https://github.com/sanity-io/plugin-kit/commit/965c2eb1e2e57836833aef30acfcf555192ae1ad))
- **deps:** Update dependency @sanity/pkg-utils to v6.8.4 ([#193](https://github.com/sanity-io/plugin-kit/issues/193)) ([80070dd](https://github.com/sanity-io/plugin-kit/commit/80070dd02a2f2a5ba4ca168a60d76689b67b0952))
- **deps:** Update dependency get-it to v8.4.27 ([#188](https://github.com/sanity-io/plugin-kit/issues/188)) ([126dd57](https://github.com/sanity-io/plugin-kit/commit/126dd571b856c6dbb3f676e5266302104ffa5171))

## [4.0.5](https://github.com/sanity-io/plugin-kit/compare/v4.0.4...v4.0.5) (2024-04-18)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.7.0 ([#185](https://github.com/sanity-io/plugin-kit/issues/185)) ([f19fedc](https://github.com/sanity-io/plugin-kit/commit/f19fedce6505971dde8f2287e02b2a2551c91273))
- **deps:** Update dependency get-it to v8.4.24 ([#183](https://github.com/sanity-io/plugin-kit/issues/183)) ([f2e9b61](https://github.com/sanity-io/plugin-kit/commit/f2e9b61d513a7b7f509faea66fc6772ab843deae))
- **deps:** Update dependency get-it to v8.4.26 ([#184](https://github.com/sanity-io/plugin-kit/issues/184)) ([3510a84](https://github.com/sanity-io/plugin-kit/commit/3510a84b9432b3b17759d0e3e4d4e82b4756b80a))

## [4.0.4](https://github.com/sanity-io/plugin-kit/compare/v4.0.3...v4.0.4) (2024-04-16)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.6.6 ([#180](https://github.com/sanity-io/plugin-kit/issues/180)) ([a7f1277](https://github.com/sanity-io/plugin-kit/commit/a7f127754b169273fca4b59e0d08c2941d10fdb7))
- **deps:** Update dependency get-it to v8.4.23 ([#177](https://github.com/sanity-io/plugin-kit/issues/177)) ([19ff4eb](https://github.com/sanity-io/plugin-kit/commit/19ff4ebd75f6ac58495974b7044f704f8818064c))

## [4.0.3](https://github.com/sanity-io/plugin-kit/compare/v4.0.2...v4.0.3) (2024-04-13)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.6.3 ([#173](https://github.com/sanity-io/plugin-kit/issues/173)) ([7986a96](https://github.com/sanity-io/plugin-kit/commit/7986a96d352c5a9257b5176f950bf296492d2d63))
- **deps:** Update dependency @sanity/pkg-utils to v6.6.4 ([#174](https://github.com/sanity-io/plugin-kit/issues/174)) ([ec8d7f9](https://github.com/sanity-io/plugin-kit/commit/ec8d7f96518c929b668465b64dea38426626a975))
- **deps:** Update dependency @sanity/pkg-utils to v6.6.5 ([#175](https://github.com/sanity-io/plugin-kit/issues/175)) ([90db0a6](https://github.com/sanity-io/plugin-kit/commit/90db0a665f29414debf67dd01fed69e1295af116))

## [4.0.2](https://github.com/sanity-io/plugin-kit/compare/v4.0.1...v4.0.2) (2024-04-13)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.6.2 ([#172](https://github.com/sanity-io/plugin-kit/issues/172)) ([9597b4f](https://github.com/sanity-io/plugin-kit/commit/9597b4f7ba9ac96ae8d36cacfebf6db9b94bc2d5))

## [4.0.1](https://github.com/sanity-io/plugin-kit/compare/v4.0.0...v4.0.1) (2024-04-12)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v6.6.1 ([#169](https://github.com/sanity-io/plugin-kit/issues/169)) ([0b8f0ac](https://github.com/sanity-io/plugin-kit/commit/0b8f0acc32754e99b43d0a09e4a03610660fcbce))

## [4.0.0](https://github.com/sanity-io/plugin-kit/compare/v3.1.12...v4.0.0) (2024-04-11)

### ⚠ BREAKING CHANGES

- **deps:** Update dependency @sanity/pkg-utils to v6.6.0 (#168)
- pkg-utils validates if `exports` are missing (#167)

### Bug Fixes

- **deps:** Update dependency @sanity/pkg-utils to v3.3.8 ([#152](https://github.com/sanity-io/plugin-kit/issues/152)) ([0fb9424](https://github.com/sanity-io/plugin-kit/commit/0fb94249a2e68e30a7f8fd96504b457132de1265))
- **deps:** Update dependency @sanity/pkg-utils to v6 ([#161](https://github.com/sanity-io/plugin-kit/issues/161)) ([7ae5bd3](https://github.com/sanity-io/plugin-kit/commit/7ae5bd35ed8e0c492ebc2d9e6cab5e663052aaef))
- **deps:** Update dependency @sanity/pkg-utils to v6.6.0 ([#168](https://github.com/sanity-io/plugin-kit/issues/168)) ([b3d525b](https://github.com/sanity-io/plugin-kit/commit/b3d525b3125c4c02c60eefe56120ba12e952b754))
- **deps:** Update dependency get-it to v8.4.19 ([#149](https://github.com/sanity-io/plugin-kit/issues/149)) ([4a06208](https://github.com/sanity-io/plugin-kit/commit/4a06208b37bd78872d3bd135ee5e37cd33641005))
- **deps:** Update dependency get-it to v8.4.20 ([#163](https://github.com/sanity-io/plugin-kit/issues/163)) ([9535972](https://github.com/sanity-io/plugin-kit/commit/9535972e216cf8c5077a914a273aecd05bf78a3b))
- **deps:** Update dependency get-it to v8.4.21 ([#164](https://github.com/sanity-io/plugin-kit/issues/164)) ([d3ee8a3](https://github.com/sanity-io/plugin-kit/commit/d3ee8a3d12ff1235582368f4814d428c87a985c8))
- **deps:** Update dependency nodemon to v3.1.0 ([#153](https://github.com/sanity-io/plugin-kit/issues/153)) ([34fb024](https://github.com/sanity-io/plugin-kit/commit/34fb024b63b7985274114f32885cef3df638c75a))
- **deps:** Update dependency npm-packlist to v8 ([#127](https://github.com/sanity-io/plugin-kit/issues/127)) ([1c09909](https://github.com/sanity-io/plugin-kit/commit/1c0990927e4f454b13ca0f060c409149cab97940))
- **deps:** Update dependency postcss to v8.4.38 ([#150](https://github.com/sanity-io/plugin-kit/issues/150)) ([289a700](https://github.com/sanity-io/plugin-kit/commit/289a70022bc888a2592a3432c0bf27301209cd16))
- **deps:** Update dependency spdx-license-ids to v3.0.17 ([#151](https://github.com/sanity-io/plugin-kit/issues/151)) ([af392af](https://github.com/sanity-io/plugin-kit/commit/af392af4531a7d752069e61f761d23de259f569e))
- pin dependencies ([#141](https://github.com/sanity-io/plugin-kit/issues/141)) ([167f801](https://github.com/sanity-io/plugin-kit/commit/167f8012d0c96e036eb416a16a5fd155d559a0e2))
- pkg-utils validates if `exports` are missing ([#167](https://github.com/sanity-io/plugin-kit/issues/167)) ([3daaa3d](https://github.com/sanity-io/plugin-kit/commit/3daaa3dbdf948ecd1da3b7dca419bf50e93eb8da))

## [3.1.12](https://github.com/sanity-io/plugin-kit/compare/v3.1.11...v3.1.12) (2024-04-11)

### Bug Fixes

- use a more secure release pipeline ([f5569c0](https://github.com/sanity-io/plugin-kit/commit/f5569c073b90937ba11628222d9118376bde5db9))

## [3.1.11](https://github.com/sanity-io/plugin-kit/compare/v3.1.10...v3.1.11) (2024-04-11)

### Bug Fixes

- change ordering for `import` and `require` ([88bf94f](https://github.com/sanity-io/plugin-kit/commit/88bf94f2dd507abaf4673448670a203e08070589))
- **docs:** fix command to install build tool ([cf131ba](https://github.com/sanity-io/plugin-kit/commit/cf131ba7e9320240fa7bdd5b8a971c2a474df478))
- enable provenance on the CI ([d7d69cb](https://github.com/sanity-io/plugin-kit/commit/d7d69cbbc230a409d9767d087eac85663e4ddcd6))

## [3.1.10](https://github.com/sanity-io/plugin-kit/compare/v3.1.9...v3.1.10) (2023-08-11)

### Bug Fixes

- **deps:** bump non-major ([03a25d0](https://github.com/sanity-io/plugin-kit/commit/03a25d0000485d49346ab8f81b128b272cbb42dc))

## [3.1.9](https://github.com/sanity-io/plugin-kit/compare/v3.1.8...v3.1.9) (2023-08-11)

### Bug Fixes

- pin styled-components to `^5.2` ([10922da](https://github.com/sanity-io/plugin-kit/commit/10922da2a3778e0170362ede32eaa95dc1e28a5a))

## [3.1.8](https://github.com/sanity-io/plugin-kit/compare/v3.1.7...v3.1.8) (2023-08-11)

### Bug Fixes

- add npm provenance support ([adb4b09](https://github.com/sanity-io/plugin-kit/commit/adb4b09c62e927bfb6813557078aee2f7c52df60))
- **deps:** update dependencies (non-major) ([#77](https://github.com/sanity-io/plugin-kit/issues/77)) ([7ab69eb](https://github.com/sanity-io/plugin-kit/commit/7ab69eb41deb09857164375de1be0bc3fab928d8))
- **deps:** update dependency concurrently to v8 ([#87](https://github.com/sanity-io/plugin-kit/issues/87)) ([ccb1668](https://github.com/sanity-io/plugin-kit/commit/ccb16689139b6a485f69ff6c0aa2a5a6d48e5b67))

## [3.1.7](https://github.com/sanity-io/plugin-kit/compare/v3.1.6...v3.1.7) (2023-02-20)

### Bug Fixes

- **docs:** added [@latest](https://github.com/latest) to all npx command examples ([9c74678](https://github.com/sanity-io/plugin-kit/commit/9c74678447644edbc5f5b5a51529ad650e40b336))

## [3.1.6](https://github.com/sanity-io/plugin-kit/compare/v3.1.5...v3.1.6) (2023-02-14)

### Bug Fixes

- no longer log workflow inputs ([25f248c](https://github.com/sanity-io/plugin-kit/commit/25f248ce0235cbfe71cc00ae9c91f7c8bf6402ac))
- update template to use tagged versions ([90b98b1](https://github.com/sanity-io/plugin-kit/commit/90b98b176c1829ff4d042cce73e21b250f86e4a0))

## [3.1.5](https://github.com/sanity-io/plugin-kit/compare/v3.1.4...v3.1.5) (2023-02-14)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#50](https://github.com/sanity-io/plugin-kit/issues/50)) ([50bcd91](https://github.com/sanity-io/plugin-kit/commit/50bcd910f142a7c93efc90874dd7ac5e8e1b8f6e))
- **deps:** update dependency get-it to v8 ([#62](https://github.com/sanity-io/plugin-kit/issues/62)) ([d4df7ee](https://github.com/sanity-io/plugin-kit/commit/d4df7ee95b3f8592ed294503eec2fe2bba2bdce0))
- **deps:** update dependency get-latest-version to v5 ([#67](https://github.com/sanity-io/plugin-kit/issues/67)) ([ee37311](https://github.com/sanity-io/plugin-kit/commit/ee373117fba7201199a60e3c860bd77bef675b5f))
- remove `.npmrc` and `legacy-peer-deps` ([#68](https://github.com/sanity-io/plugin-kit/issues/68)) ([f352624](https://github.com/sanity-io/plugin-kit/commit/f352624d2a033803861b57ffde97a9a96ff7604a))

## [3.1.4](https://github.com/sanity-io/plugin-kit/compare/v3.1.3...v3.1.4) (2023-01-13)

### Bug Fixes

- removed incorrect eslint instructions when eslint fails with an unknown error ([932afd2](https://github.com/sanity-io/plugin-kit/commit/932afd2ae51d066dbd6752582effe5c40c9a5099))

## [3.1.3](https://github.com/sanity-io/plugin-kit/compare/v3.1.2...v3.1.3) (2023-01-13)

### Bug Fixes

- changed order of import and require ([2e341d2](https://github.com/sanity-io/plugin-kit/commit/2e341d2cb80c430de5511f22991ffe82fc94e6ad))

## [3.1.2](https://github.com/sanity-io/plugin-kit/compare/v3.1.1...v3.1.2) (2023-01-05)

### Bug Fixes

- no longer depends on find-babel-config ([838fe42](https://github.com/sanity-io/plugin-kit/commit/838fe42f5cbf846d31e1ce58a630992c35c3ab0b))

## [3.1.1](https://github.com/sanity-io/plugin-kit/compare/v3.1.0...v3.1.1) (2023-01-04)

### Bug Fixes

- check for .prettierrc.json ([5669a52](https://github.com/sanity-io/plugin-kit/commit/5669a52bdffd6010d078d901831c4943f879e685))
- inject dist in pkg-config.ts so it works for packages with lib outDir ([b94700c](https://github.com/sanity-io/plugin-kit/commit/b94700cc47503f818801b1b58a794f4ca2c24af6))

## [3.1.0](https://github.com/sanity-io/plugin-kit/compare/v3.0.0...v3.1.0) (2023-01-04)

### Features

- verify that no duplicate prettier or eslint config exits ([78eb114](https://github.com/sanity-io/plugin-kit/commit/78eb1146620e8e46c099c6574175170d64485d70))

## [3.0.0](https://github.com/sanity-io/plugin-kit/compare/v2.2.0...v3.0.0) (2023-01-02)

### ⚠ BREAKING CHANGES

- `emitDeclarationOnly` is now a required compiler option.
  Run `plugin-kit verify-package` to get hints about how to apply required changes.
- `rootDir` is now expected to be set to the root directory of the project.
  Run `plugin-kit verify-package` to get hints about how to apply required changes.
- `outDir` is now required in `tsconfig.json`. Run `plugin-kit verify-package` to
  get hints about how to apply required changes.

### Features

- add a `ui` preset ([776950e](https://github.com/sanity-io/plugin-kit/commit/776950eae0a9a672d5d9a2217c5e841480e07e40))
- initialize with `format` script ([9d753c2](https://github.com/sanity-io/plugin-kit/commit/9d753c21da5b1007b0f099ababa4b84589814953))
- optional `outDir` directory ([13ef06e](https://github.com/sanity-io/plugin-kit/commit/13ef06ef0787d7cb9341924c346882410a69fa36))
- run `pkg-utils` in strict mode ([4ec8613](https://github.com/sanity-io/plugin-kit/commit/4ec86135144d8a8299e2366cb1cb224a185fd593))
- validate `emitDeclarationOnly` compiler option ([d60d46e](https://github.com/sanity-io/plugin-kit/commit/d60d46e65025ef7f735707613992c6e385390f7c))
- validate presence of `outDir` in tsconfig ([89d0978](https://github.com/sanity-io/plugin-kit/commit/89d0978164c07da6c8ea82efd649558fa7667c8e))

### Bug Fixes

- correct typos and formatting ([6dc04be](https://github.com/sanity-io/plugin-kit/commit/6dc04be77c8f416ac9fa22cd7a87f5fb878246c6))
- **deps:** install latest dependencies ([819efff](https://github.com/sanity-io/plugin-kit/commit/819efff8999e1cd41e38c41d0aa6011af5df3975))
- **deps:** upgrade to `@sanity/pkg-utils@2` ([7d1d7e6](https://github.com/sanity-io/plugin-kit/commit/7d1d7e671008d54bbb66e9caf4abea9ec125920c))
- final newline ([2109f76](https://github.com/sanity-io/plugin-kit/commit/2109f76eb0c697d5138a90f441e3dd0f09ba2be2))
- format comment in .gitignore ([9dae13d](https://github.com/sanity-io/plugin-kit/commit/9dae13d3dbe89f1c452433389e8b87b2e55fb837))
- format readmes and examples ([6d26a0c](https://github.com/sanity-io/plugin-kit/commit/6d26a0c7d5fc7c17bf7fe0f9fed66d5623232ac0))
- install `styled-components` ([446bf14](https://github.com/sanity-io/plugin-kit/commit/446bf14d7d386078051f0f92910c4d0915af45cc))
- remove `jsx` validation ([6617a04](https://github.com/sanity-io/plugin-kit/commit/6617a043ce952cd51ccc4022742f7e248b311711))

### Code Refactoring

- expect `rootDir` to be set to root directory ([41cd4ef](https://github.com/sanity-io/plugin-kit/commit/41cd4effe9b4bef89161c95a1468937f2610fb57))

## [2.2.0](https://github.com/sanity-io/plugin-kit/compare/v2.1.19...v2.2.0) (2022-12-07)

### Features

- added ui-workshop preset ([d9a1ec5](https://github.com/sanity-io/plugin-kit/commit/d9a1ec50659146d5df102a6ee6fe7d52abc36686))

## [2.1.19](https://github.com/sanity-io/plugin-kit/compare/v2.1.18...v2.1.19) (2022-12-01)

### Bug Fixes

- **docs:** sanity dev instead of sanity start ([f068ad8](https://github.com/sanity-io/plugin-kit/commit/f068ad83d8dde680b04230dd65bffeecfc3b0259))

## [2.1.18](https://github.com/sanity-io/plugin-kit/compare/v2.1.17...v2.1.18) (2022-11-30)

### Bug Fixes

- use sanity ^3.0.0 and @sanity/ui ^1.0.0 for plugins ([9f2c6c6](https://github.com/sanity-io/plugin-kit/commit/9f2c6c65dda75d6d09639935609c391b3237fc57))

## [2.1.17](https://github.com/sanity-io/plugin-kit/compare/v2.1.16...v2.1.17) (2022-11-22)

### Bug Fixes

- workflow manual trigger now includes branch name om run-name ([0596fdf](https://github.com/sanity-io/plugin-kit/commit/0596fdf850cedce588608b2c18fc400e29247efc))

## [2.1.16](https://github.com/sanity-io/plugin-kit/compare/v2.1.15...v2.1.16) (2022-11-16)

### Bug Fixes

- **docs:** quickstart correction ([02a0fa4](https://github.com/sanity-io/plugin-kit/commit/02a0fa44ac104080df5aa0e79c6b66275cf1575c))

## [2.1.15](https://github.com/sanity-io/plugin-kit/compare/v2.1.14...v2.1.15) (2022-11-16)

### Bug Fixes

- **docs:** added more details on inject command ([9f0d3ae](https://github.com/sanity-io/plugin-kit/commit/9f0d3ae1a8dedbb3c5c0f9443ac6088fe170b66c))

## [2.1.14](https://github.com/sanity-io/plugin-kit/compare/v2.1.13...v2.1.14) (2022-11-15)

### Bug Fixes

- **deps:** update dependency get-it to v7 ([#28](https://github.com/sanity-io/plugin-kit/issues/28)) ([9928b10](https://github.com/sanity-io/plugin-kit/commit/9928b10aa42dc128b17c4eaae9fdae1a4a439ca1))
- **deps:** update dependency git-user-info to v2 ([#20](https://github.com/sanity-io/plugin-kit/issues/20)) ([71ea801](https://github.com/sanity-io/plugin-kit/commit/71ea80136c86e7875fdd8a3c6cffcf62b5ea388b))
- **deps:** update dependency npm-packlist to v7 ([#33](https://github.com/sanity-io/plugin-kit/issues/33)) ([bb883c8](https://github.com/sanity-io/plugin-kit/commit/bb883c836b8a5f81c26c873426337aaaf6edc4b3))
- **deps:** update dependency postcss to ^8.4.19 ([#45](https://github.com/sanity-io/plugin-kit/issues/45)) ([21a7c0c](https://github.com/sanity-io/plugin-kit/commit/21a7c0cca3fe96094cda188dfcebd07ed4dc46f8))
- **deps:** update dependency validate-npm-package-name to v5 ([#37](https://github.com/sanity-io/plugin-kit/issues/37)) ([4005536](https://github.com/sanity-io/plugin-kit/commit/40055360f5dafa6f802ba4145deeb626e98ba9cf))
- show correct yalc command for both npm and yarn ([47ac2a0](https://github.com/sanity-io/plugin-kit/commit/47ac2a0a54ba13ad71fe4dedbdd6a4b791e4c9ff))
- support how renovatebot generate lockfiles ([#47](https://github.com/sanity-io/plugin-kit/issues/47)) ([160e64b](https://github.com/sanity-io/plugin-kit/commit/160e64bba42fc0b61c5a1b6dd9de5072eeeeb719))

## [2.1.13](https://github.com/sanity-io/plugin-kit/compare/v2.1.12...v2.1.13) (2022-11-15)

### Bug Fixes

- shortened the V3 banner and added it to init readme ([31757d7](https://github.com/sanity-io/plugin-kit/commit/31757d71d16e4a9c7536a857a01b3e52419f8cf1))

## [2.1.12](https://github.com/sanity-io/plugin-kit/compare/v2.1.11...v2.1.12) (2022-11-14)

### Bug Fixes

- **docs:** made check secrets an explicit step in semver-workflow readme ([9315e14](https://github.com/sanity-io/plugin-kit/commit/9315e14f0a27cfa394528f43e721e6695df9be51))
- semver-workflow readme link ([f454246](https://github.com/sanity-io/plugin-kit/commit/f454246f4cb24fb8c92059f56c87270910ccadba))

## [2.1.11](https://github.com/sanity-io/plugin-kit/compare/v2.1.10...v2.1.11) (2022-11-14)

### Bug Fixes

- made inject readme consider more things as matching ([33acfff](https://github.com/sanity-io/plugin-kit/commit/33acffffc9ce933b703999ad5cd283c1c27f635a))

## [2.1.10](https://github.com/sanity-io/plugin-kit/compare/v2.1.9...v2.1.10) (2022-11-14)

### Bug Fixes

- link-watch now works when the watch directory does not exist on startup ([a4acd54](https://github.com/sanity-io/plugin-kit/commit/a4acd54800c7866e58f44dc1785fd151aa0350a2))

## [2.1.9](https://github.com/sanity-io/plugin-kit/compare/v2.1.8...v2.1.9) (2022-11-14)

### Bug Fixes

- semver-workflow readme is now compatible with init ([95e8cba](https://github.com/sanity-io/plugin-kit/commit/95e8cba76582474271734f5e9259d9e5ce85acda))

## [2.1.8](https://github.com/sanity-io/plugin-kit/compare/v2.1.7...v2.1.8) (2022-11-07)

### Bug Fixes

- **deps:** sanity 3.0.0-rc.1 ([aa2d619](https://github.com/sanity-io/plugin-kit/commit/aa2d6196dd3c20e26bee0f3f5df125d3a8d9cba3))
- **deps:** sanity 3.0.0-rc.2 ([345eaa8](https://github.com/sanity-io/plugin-kit/commit/345eaa8808e6ee158cb10c25f73e3337be8fff81))

## [2.1.7](https://github.com/sanity-io/plugin-kit/compare/v2.1.6...v2.1.7) (2022-11-04)

### Bug Fixes

- workflow name based on inputs ([75c8932](https://github.com/sanity-io/plugin-kit/commit/75c89321c71025bf2de2c3911d58ad4b084c8dc3))

## [2.1.6](https://github.com/sanity-io/plugin-kit/compare/v2.1.5...v2.1.6) (2022-11-04)

### Bug Fixes

- package.json is now part of exports ([9e0631a](https://github.com/sanity-io/plugin-kit/commit/9e0631af37b7e1c87945d5ae9fc82775c8eebe4c))

## [2.1.5](https://github.com/sanity-io/plugin-kit/compare/v2.1.4...v2.1.5) (2022-11-04)

### Bug Fixes

- no longer includes tag in sanity devDependency range ([bd33294](https://github.com/sanity-io/plugin-kit/commit/bd33294b275f2fc9ca926cae6f998fea066e8ed7))

## [2.1.4](https://github.com/sanity-io/plugin-kit/compare/v2.1.3...v2.1.4) (2022-11-04)

### Bug Fixes

- test --if-present in workflow ([f243753](https://github.com/sanity-io/plugin-kit/commit/f24375375b3531f3b3c5aecfe2611fe19751b795))

## [2.1.3](https://github.com/sanity-io/plugin-kit/compare/v2.1.2...v2.1.3) (2022-11-04)

### Bug Fixes

- typo in workflow ([752eb16](https://github.com/sanity-io/plugin-kit/commit/752eb16fe3ea0a5b371aaafc6245d06e098ff899))

## [2.1.2](https://github.com/sanity-io/plugin-kit/compare/v2.1.1...v2.1.2) (2022-11-04)

### Bug Fixes

- removed duplicated release.needs in workflow ([9ba8356](https://github.com/sanity-io/plugin-kit/commit/9ba83560682190666287fc77654c194b8ef546c8))

## [2.1.1](https://github.com/sanity-io/plugin-kit/compare/v2.1.0...v2.1.1) (2022-11-04)

### Bug Fixes

- if the build step fails release should halt ([a1bb635](https://github.com/sanity-io/plugin-kit/commit/a1bb635b8c7622b67fcfb639bd22ae601e2fba06))

## [2.1.0](https://github.com/sanity-io/plugin-kit/compare/v2.0.9...v2.1.0) (2022-11-04)

### Features

- add `prettier-plugin-packagejson` ([937f4bc](https://github.com/sanity-io/plugin-kit/commit/937f4bce5f1e5fea3ad5482bca39641b1078b667))

### Bug Fixes

- `@sanity/ui@v1` is a prerelease and must be exact ([e8641b9](https://github.com/sanity-io/plugin-kit/commit/e8641b97a3ecd3ada07e649244ea5a359e27303b))
- node validation only checks for starts with >=14 now ([2a77c61](https://github.com/sanity-io/plugin-kit/commit/2a77c61c3669c766dc8c7573ffe9ab4f3b5a2541))
- only peer deps should use `||` semver ranges ([9869feb](https://github.com/sanity-io/plugin-kit/commit/9869febd0e32324c356003cca2cefeb14bad40f6))
- polyfill `String.replaceAll` for Node v14 ([33e4deb](https://github.com/sanity-io/plugin-kit/commit/33e4debe0346c94694a64f6d1ac02858851ea34b))
- remove purple-unicorn references ([34c745a](https://github.com/sanity-io/plugin-kit/commit/34c745a1bf63edd0ea5f3098e7d0cf84efb4dfca))
- replaceAll -> replace ([e2f574c](https://github.com/sanity-io/plugin-kit/commit/e2f574c1286c2d5b400a89f864d781f2c3f26726))
- shorter version numbers are better ([b860b9c](https://github.com/sanity-io/plugin-kit/commit/b860b9c5c0000fdef22df0427247d91c45ba414b))
- update semver `main.yaml` template ([82d72e6](https://github.com/sanity-io/plugin-kit/commit/82d72e6cb4270ffa015d2a844448a6c58ca7771e))
- use `.prettierrc.json` instead of `.js` ([39a2a52](https://github.com/sanity-io/plugin-kit/commit/39a2a5251d8a807803a79b257e465767b2802939))
- use latest `@sanity/ui` exact version ([c5e8643](https://github.com/sanity-io/plugin-kit/commit/c5e8643d3420d5df0c6696dfb24e7d7d2c1ac1af))
- use main as default branch in workflow and releaserc ([4d06bb3](https://github.com/sanity-io/plugin-kit/commit/4d06bb3f91c7b7f323d90bb60883ab0c8686cc52))

## [2.0.9](https://github.com/sanity-io/plugin-kit/compare/v2.0.8...v2.0.9) (2022-11-03)

### Bug Fixes

- also link-watch ts files by default ([07f07fc](https://github.com/sanity-io/plugin-kit/commit/07f07fc3d3e166bceb1219adb08beda31a8d72fe))

## [2.0.8](https://github.com/sanity-io/plugin-kit/compare/v2.0.7...v2.0.8) (2022-11-03)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#27](https://github.com/sanity-io/plugin-kit/issues/27)) ([6753319](https://github.com/sanity-io/plugin-kit/commit/6753319d7f27dfd29b6d7158cd5e421ee5c4ce84))
- npmignore not needed as we use `pkg.files` ([28a085d](https://github.com/sanity-io/plugin-kit/commit/28a085da8fba960915473c9cce556eb1d2efddbf))

## [2.0.7](https://github.com/sanity-io/plugin-kit/compare/v2.0.6...v2.0.7) (2022-11-02)

### Bug Fixes

- added parcel to deprecated dependencies check ([6172dcb](https://github.com/sanity-io/plugin-kit/commit/6172dcb1c8c96ec8c8d87246bd5998fc4b9ba246))

## [2.0.6](https://github.com/sanity-io/plugin-kit/compare/v2.0.5...v2.0.6) (2022-11-02)

### Bug Fixes

- added yalc files to gitignore template ([1442bbd](https://github.com/sanity-io/plugin-kit/commit/1442bbd09458f61e669a48f41c38270d94abb79b))

## [2.0.5](https://github.com/sanity-io/plugin-kit/compare/v2.0.4...v2.0.5) (2022-11-02)

### Bug Fixes

- require index.js or index.ts as entrypoint for the plugin ([7c25507](https://github.com/sanity-io/plugin-kit/commit/7c25507a105a6e362355d283e67e8726628a6e96))

## [2.0.4](https://github.com/sanity-io/plugin-kit/compare/v2.0.3...v2.0.4) (2022-11-02)

### Bug Fixes

- use .esm.js for default ([4b63b88](https://github.com/sanity-io/plugin-kit/commit/4b63b8813cc931242295e2b74648002c4a58a8a5))

## [2.0.3](https://github.com/sanity-io/plugin-kit/compare/v2.0.2...v2.0.3) (2022-11-02)

### Bug Fixes

- added package.config.ts to eslintignore ([2d20f01](https://github.com/sanity-io/plugin-kit/commit/2d20f018e63f6e309b779d02b7fb8b0b42c372b2))

## [2.0.2](https://github.com/sanity-io/plugin-kit/compare/v2.0.1...v2.0.2) (2022-11-02)

### Bug Fixes

- now uses defineConfig and definePlugin in templates ([a678d6d](https://github.com/sanity-io/plugin-kit/commit/a678d6d63c0d9ae89d60e4a2f49b404209258cd1))

## [2.0.1](https://github.com/sanity-io/plugin-kit/compare/v2.0.0...v2.0.1) (2022-11-02)

### Bug Fixes

- pins sanity to dev-preview || 3.0.0-rc.0 ([cb46dd9](https://github.com/sanity-io/plugin-kit/commit/cb46dd9236d8b735243e5da0ddd363e4e526fe10))

## [2.0.0](https://github.com/sanity-io/plugin-kit/compare/v1.1.0...v2.0.0) (2022-11-02)

### ⚠ BREAKING CHANGES

- @sanity/pkg-utils is now the recommended build tool for Sanity plugins

### Features

- replaced parcel with @sanity/pkg-utils for builds ([7cd554f](https://github.com/sanity-io/plugin-kit/commit/7cd554f9c4044ff0a94cee37f8d5d5e3da19875c))

### Bug Fixes

- use jsx suffix if source already has it ([3f1a266](https://github.com/sanity-io/plugin-kit/commit/3f1a266a5b36500dbcaaa887952e7bce3b87e8a6))

## [1.1.0](https://github.com/sanity-io/plugin-kit/compare/v1.0.2...v1.1.0) (2022-10-31)

### Features

- added --ecosystem-preset to init ([219561b](https://github.com/sanity-io/plugin-kit/commit/219561bc90d29d4babd331588ce16ca6d9b9bdd2))
- added inject command and support for --preset ([b5f5377](https://github.com/sanity-io/plugin-kit/commit/b5f53777f16591f083956ac272c33d619ad1eb65))
- build related package.json entries are overridden instead of retained ([deb87b0](https://github.com/sanity-io/plugin-kit/commit/deb87b04a3730d5f0eefa4896b3d5465b62b505d))
- force package versions and made stricter verifications ([9d030fb](https://github.com/sanity-io/plugin-kit/commit/9d030fb064368c6ffa21958288cd5bd94f97229d))
- inject adds the same dependencies as init now ([dd30373](https://github.com/sanity-io/plugin-kit/commit/dd30373a3f0d0b41c37d9272cb08f202d66812ad))
- preset semantic-release now updates README.md when it exists (naively) ([0a33a25](https://github.com/sanity-io/plugin-kit/commit/0a33a254fc137e8f3b2db0234594e725b432cfd3))
- semver-workflow now injects .npmrc with legacy-peer-deps=true ([7c53c7a](https://github.com/sanity-io/plugin-kit/commit/7c53c7a7edabbe1f219cdeb5438475099acaceb6))

### Bug Fixes

- add missing lint-staged config ([071a01d](https://github.com/sanity-io/plugin-kit/commit/071a01db169d08ae89241af29c7653fb5f1c6569))
- added --dry-run flag to release job for safety ([c09c4f3](https://github.com/sanity-io/plugin-kit/commit/c09c4f32282d2eaabf503ac89918b6071dd5c719))
- forced dependencies now works correctly ([9b520f7](https://github.com/sanity-io/plugin-kit/commit/9b520f72f9715e61e5f4b8d231137fdeb4b392eb))
- imports in studio config example ([a6a5b2e](https://github.com/sanity-io/plugin-kit/commit/a6a5b2ed47f9090354c145b17ae3e32ec0e1347b))
- readme newlines ([8be3aca](https://github.com/sanity-io/plugin-kit/commit/8be3acace8af5c91f1ba6b0d6d23166b1200db8c))
- **semantic-workflow:** filter out README sections that exists "close enough" ([04a8b8a](https://github.com/sanity-io/plugin-kit/commit/04a8b8a63a09ec3a3398b7c1e61c609dafb45568))
- **semantic-workflow:** npmrc bundling ([31c0e77](https://github.com/sanity-io/plugin-kit/commit/31c0e775ad86b27e8c1ca777d983265feecca755))
- show note about manual config steps in semver-workflow ([f36fc55](https://github.com/sanity-io/plugin-kit/commit/f36fc55585fb8f2cba6a157ba0a482f4cef2fcc9))
- url readme url ([c8730da](https://github.com/sanity-io/plugin-kit/commit/c8730da4e65b96a30b1e7d77dd9079c29b272d47))
- use correct @sanity/ui package name ([1f224a9](https://github.com/sanity-io/plugin-kit/commit/1f224a94e65e0a77fbf9d1e2e2abd201ea16914a))

## [1.0.2](https://github.com/sanity-io/plugin-kit/compare/v1.0.1...v1.0.2) (2022-09-27)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#10](https://github.com/sanity-io/plugin-kit/issues/10)) ([25deacd](https://github.com/sanity-io/plugin-kit/commit/25deacdf8b2160222a1da31f88f10421b8d5fdd6))
- **deps:** update dependency get-latest-version to v4 ([86cbf08](https://github.com/sanity-io/plugin-kit/commit/86cbf0878553d0d8e1210aae935f0594395ade7b))
- **deps:** version bumps and updated dependent code ([d9cb8b0](https://github.com/sanity-io/plugin-kit/commit/d9cb8b0148d101ee1d2d33b9f9c590fbdba56a16))
- verify-studio config file detection support for tsx and jsx ([73e27bc](https://github.com/sanity-io/plugin-kit/commit/73e27bc0dbc84153b2067d4c5a67f897d2e6b886))

## [1.0.1](https://github.com/sanity-io/plugin-kit/compare/v1.0.0...v1.0.1) (2022-08-24)

### Bug Fixes

- setup semantic-release ([e091626](https://github.com/sanity-io/plugin-kit/commit/e091626c859f950a91bdb8f17af282f47215ef35))
- use dev-preview tag as sanity peer dependency ([2b3e312](https://github.com/sanity-io/plugin-kit/commit/2b3e31204552cfca5e9c1cd258e5dd94bfc04b54))

# 1.0.0 (2022-08-17)

### Bug Fixes

- **build:** allow filenames with multiple dots ([e577652](https://github.com/sanity-io/plugin-kit/commit/e5776527af48f3d05533e6b277166e8daa53db26)), closes [#4](https://github.com/sanity-io/plugin-kit/issues/4)
- changed recommended link command to work with npm ([a204163](https://github.com/sanity-io/plugin-kit/commit/a204163f1785b41ac3f719dfd0c4a6faf1bbd992))
- **eslint:** add lib (compiled output) to ignorePatterns, drop prettier/react extension ([f9fab24](https://github.com/sanity-io/plugin-kit/commit/f9fab24cfeec538979d6bc9cfe5deeaded3b2dd7))
- **npm:** lock eslint to ^7.0.0 ([dda5eb1](https://github.com/sanity-io/plugin-kit/commit/dda5eb17b073ff1a2f96ad28d12b44e84eef9453))
- **npm:** use semver range for dependencies ([30768d2](https://github.com/sanity-io/plugin-kit/commit/30768d24839626af84661c09bb9f99d3fe6a2d20))
- setup `@sanity/semantic-release-preset` ([751bdbc](https://github.com/sanity-io/plugin-kit/commit/751bdbcc88a364bf97f262bbb36360f87cfd2e39))
- spawning child process on windows ([#7](https://github.com/sanity-io/plugin-kit/issues/7)) ([f82bd4d](https://github.com/sanity-io/plugin-kit/commit/f82bd4daf2741d12eb8391eaf14e2fc7d6d2a6f2))
- tap.includes -> tap.match ([a9b58d7](https://github.com/sanity-io/plugin-kit/commit/a9b58d75d2527ed44fc98921dcd4276d7c944bef))
- test full absolute path before trying alternatives ([dacf59e](https://github.com/sanity-io/plugin-kit/commit/dacf59eb0652451417a86a6600b85a8ee746015d))
- **tests:** normalize npm-packlist paths ([60812c2](https://github.com/sanity-io/plugin-kit/commit/60812c2dcf5508388cb5c24ccf56f6ba268cd388))
- **tests:** normalize path in cli.test.js ([c2bc162](https://github.com/sanity-io/plugin-kit/commit/c2bc162f3c811290aa3f155e48ce6353e0bae4b8))
- **tests:** replace doesNotHave with notMatch ([b8bcf94](https://github.com/sanity-io/plugin-kit/commit/b8bcf946ab582c18bd98c2b6f83ac718511c10b3))
- **verify:** allow query parameters on imports (raw css etc) ([51339b1](https://github.com/sanity-io/plugin-kit/commit/51339b1957c37f972325d01c5ca016972db0b87e))

### chore

- drop support for node 10 ([cfd00b1](https://github.com/sanity-io/plugin-kit/commit/cfd00b13df6fbb096fe1f8a865351aa6847fdd99))

### Features

- assert @sanity/ui + @sanity/icons are dependencies if used ([1b5a3f1](https://github.com/sanity-io/plugin-kit/commit/1b5a3f1e7259af04c377bac3cd07de87c7d63aae))
- initial version ([7c2569a](https://github.com/sanity-io/plugin-kit/commit/7c2569a9365636ad827fd1e375220e48005077e9))
- **npm:** add lint task to scripts ([33823a7](https://github.com/sanity-io/plugin-kit/commit/33823a74d1ab6e1cc060b88572d9dc7a5d1e337f))

### BREAKING CHANGES

- We no longer support node 10, because it is out of LTS
