# @sanity/color-input

## 7.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 7.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 7.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Move styling from vanilla-extract to CSS Modules. The stylesheet still ships as the `./bundle.css` export and keeps the same rules, now with content-hashed class names.

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 7.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 6.1.11

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 6.1.10

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 6.1.9

### Patch Changes

- [#2273](https://github.com/sanity-io/plugins/pull/2273) [`4651c2d`](https://github.com/sanity-io/plugins/commit/4651c2d64f446563bae3beb8740b714dc18e63c2) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Keep field group tabs in place when a color field first loads. The color input now shows its own loading state instead of suspending the document form.

## 6.1.8

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - Build the vanilla-extract styles with `identifiers: 'safe'`, so every release gets its own class names. The previous hash covered only the package name and file path, so a release that reordered a file's styles reused the class names of the previous release for different rules, and a page that loaded the stylesheets of both releases styled elements with the wrong rules.

## 6.1.7

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 6.1.6

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 6.1.5

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 6.1.4

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 6.1.3

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 6.1.2

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 6.1.1

### Patch Changes

- [#1821](https://github.com/sanity-io/plugins/pull/1821) [`1c44147`](https://github.com/sanity-io/plugins/commit/1c44147a8d218d1c4c2a02856169f050d28937b8) Thanks [@stipsan](https://github.com/stipsan)! - Make color preview `prepare` accept optional selected fields for Sanity next typing

## 6.1.0

### Minor Changes

- [#1670](https://github.com/sanity-io/plugins/pull/1670) [`cfa596d`](https://github.com/sanity-io/plugins/commit/cfa596d036aced36b4c136b372da051e1a15a474) Thanks [@stipsan](https://github.com/stipsan)! - Migrate styling from `styled-components` and inline `style` objects to vanilla-extract. The plugin no longer requires a `styled-components` peer dependency; styles ship via the `./bundle.css` export (auto-injected when importing the package).

### Patch Changes

- [#1362](https://github.com/sanity-io/plugins/pull/1362) [`6c2470e`](https://github.com/sanity-io/plugins/commit/6c2470e3193830d719a783eba82b4cb9c5bdb2a6) Thanks [@stipsan](https://github.com/stipsan)! - Replace vendored react-color class components with function components

## 6.0.20

### Patch Changes

- [#1697](https://github.com/sanity-io/plugins/pull/1697) [`d82235e`](https://github.com/sanity-io/plugins/commit/d82235ee29efbdffa8bffa2a76c147ccbb4e30e6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Remove unused internal react-color type re-exports to satisfy knip checks.

## 6.0.19

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 6.0.18

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 6.0.17

### Patch Changes

- [#1673](https://github.com/sanity-io/plugins/pull/1673) [`fa4097c`](https://github.com/sanity-io/plugins/commit/fa4097ca6ec397a2a0b38d829ef4eb7c42db3747) Thanks [@stipsan](https://github.com/stipsan)! - Replace the vendored `CustomPicker` higher-order component with color-state handling directly in the picker component

## 6.0.16

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 6.0.15

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 6.0.14

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 6.0.13

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 6.0.12

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 6.0.11

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 6.0.10

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 6.0.9

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 6.0.8

### Patch Changes

- [#1364](https://github.com/sanity-io/plugins/pull/1364) [`7f44d48`](https://github.com/sanity-io/plugins/commit/7f44d482ffb86cf6a9cc6f1417247ff6cb46b02e) Thanks [@stipsan](https://github.com/stipsan)! - Inline a small, typed fork of the `react-color` building blocks used by the color input and drop the `react-color` and `@types/react-color` dependencies

## 6.0.7

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 6.0.6

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 6.0.5

### Patch Changes

- [#869](https://github.com/sanity-io/plugins/pull/869) [`2a3f19d`](https://github.com/sanity-io/plugins/commit/2a3f19d835dbc75e79cce2a0ccd72b3c561170dd) Thanks [@renovate](https://github.com/apps/renovate)! - Replace deprecated `space` prop with `gap` to address @sanity/ui v3.2.0 deprecation warnings

## 6.0.4

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 6.0.3

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 6.0.2

### Patch Changes

- [`61bd460`](https://github.com/sanity-io/plugins/commit/61bd46026d73147b9f8a51a82fba186927327c4e) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

## 6.0.1

### Patch Changes

- [`7ddd344`](https://github.com/sanity-io/plugins/commit/7ddd344e561c862f04c4f94c84a3a3accb0e767b) Thanks [@stipsan](https://github.com/stipsan)! - Remove `use-effect-event` dependency

- [`764cf28`](https://github.com/sanity-io/plugins/commit/764cf281176986d009e7ec8d32e5fa050ca20edb) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-compiler-runtime` dep

## 6.0.0

### Major Changes

- [`20c43ac`](https://github.com/sanity-io/plugins/commit/20c43ac07e632ce5d75fd8bd9a47938e377b476b) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio V5

## 5.0.4

### Patch Changes

- [`7074855`](https://github.com/sanity-io/plugins/commit/7074855ecf139da7d7952963a12589a8f464bd0f) Thanks [@stipsan](https://github.com/stipsan)! - Fix linter issues

## 5.0.3

### Patch Changes

- [`69a8d2f`](https://github.com/sanity-io/plugins/commit/69a8d2f8ce1e8f5b342e7066dbc79a20b6687abe) Thanks [@stipsan](https://github.com/stipsan)! - Declare support for Studio v5

## 5.0.2

### Patch Changes

- [`45ed942`](https://github.com/sanity-io/plugins/commit/45ed942824ab4316d88bf7c49641164643ea519c) Thanks [@stipsan](https://github.com/stipsan)! - Use babel-plugin-styled-components to optimize styled components

## 5.0.1

### Patch Changes

- [#130](https://github.com/sanity-io/plugins/pull/130) [`4399a30`](https://github.com/sanity-io/plugins/commit/4399a3093607d330942791e2f23981906cb8b56d) Thanks [@stipsan](https://github.com/stipsan)! - Improve quality of generated dts

## 5.0.0

### Major Changes

- [#54](https://github.com/sanity-io/plugins/pull/54) [`18d4457`](https://github.com/sanity-io/plugins/commit/18d445760f5ed3795fcda15e5927ed2baf4b74c4) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio v4 or later, and node v20.19 or v22.12 or later

- [#54](https://github.com/sanity-io/plugins/pull/54) [`18d4457`](https://github.com/sanity-io/plugins/commit/18d445760f5ed3795fcda15e5927ed2baf4b74c4) Thanks [@stipsan](https://github.com/stipsan)! - Remove CJS, this package is ESM only now

### Minor Changes

- [#55](https://github.com/sanity-io/plugins/pull/55) [`00ddf80`](https://github.com/sanity-io/plugins/commit/00ddf80acd341c66a54decbed28b558ed1018de8) Thanks [@stipsan](https://github.com/stipsan)! - Add React Compiler

### Patch Changes

- [#51](https://github.com/sanity-io/plugins/pull/51) [`1344ce6`](https://github.com/sanity-io/plugins/commit/1344ce6f938a6472954ffd548b449378ccacde5a) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

- [#52](https://github.com/sanity-io/plugins/pull/52) [`6d9eff1`](https://github.com/sanity-io/plugins/commit/6d9eff1d6b04e91242f5633bbc4e785d14fd50ee) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/ui to ^3.1.11

## 4.0.7

### Patch Changes

- [#44](https://github.com/sanity-io/plugins/pull/44) [`e727a61`](https://github.com/sanity-io/plugins/commit/e727a613a71da4b6f5d78b67c01b23304c6cc4f3) Thanks [@stipsan](https://github.com/stipsan)! - Setup npm Trusted Publishing

## [4.0.6](https://github.com/sanity-io/color-input/compare/v4.0.5...v4.0.6) (2025-07-31)

### Bug Fixes

- **deps:** Update dependency @sanity/ui to v3 ([#92](https://github.com/sanity-io/color-input/issues/92)) ([dc56773](https://github.com/sanity-io/color-input/commit/dc567737712c00ac5b6c56840199d12b1052b84d))

## [4.0.5](https://github.com/sanity-io/color-input/compare/v4.0.4...v4.0.5) (2025-07-17)

### Bug Fixes

- **deps:** Update dependency use-effect-event to v2 ([#91](https://github.com/sanity-io/color-input/issues/91)) ([16d09b7](https://github.com/sanity-io/color-input/commit/16d09b726575201f60593a8d1fc04f8070679a49))

## [4.0.4](https://github.com/sanity-io/color-input/compare/v4.0.3...v4.0.4) (2025-07-09)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#88](https://github.com/sanity-io/color-input/issues/88)) ([a7f9743](https://github.com/sanity-io/color-input/commit/a7f9743864b9f9ab457d42e8cca40f3597f6f2e4))

## [4.0.3](https://github.com/sanity-io/color-input/compare/v4.0.2...v4.0.3) (2024-12-19)

### Bug Fixes

- explicitly provide default props to Checkboard component ([#78](https://github.com/sanity-io/color-input/issues/78)) ([0baa486](https://github.com/sanity-io/color-input/commit/0baa486d33234c473f81cf8da6b6547d4924a164))

## [4.0.2](https://github.com/sanity-io/color-input/compare/v4.0.1...v4.0.2) (2024-12-17)

### Bug Fixes

- support react 19 ([#81](https://github.com/sanity-io/color-input/issues/81)) ([507b550](https://github.com/sanity-io/color-input/commit/507b55086bc68115de775201c070a14b92a061ee))

## [4.0.1](https://github.com/sanity-io/color-input/compare/v4.0.0...v4.0.1) (2024-09-13)

### Bug Fixes

- **ColorInput:** add lazy loading ([#74](https://github.com/sanity-io/color-input/issues/74)) ([8a8a5cc](https://github.com/sanity-io/color-input/commit/8a8a5cc50ee92cc793d669f7dd2553d05dffb686))

## [4.0.0](https://github.com/sanity-io/color-input/compare/v3.1.2...v4.0.0) (2024-09-13)

### ⚠ BREAKING CHANGES

- **deps:** `styled-components` v6.1 or later is now required

Co-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>

- migrate to v6 pkg-utils best practice (#73)

### Features

- migrate to v6 pkg-utils best practice ([#73](https://github.com/sanity-io/color-input/issues/73)) ([b6e6637](https://github.com/sanity-io/color-input/commit/b6e66372313a4980ded900d59b2d3e9683747d9a))

### Miscellaneous Chores

- **deps:** update commitlint monorepo to v19 (major) ([303d36f](https://github.com/sanity-io/color-input/commit/303d36f15791194f194379b4d6f5876e13fdaa79))

## [3.1.2](https://github.com/sanity-io/color-input/compare/v3.1.1...v3.1.2) (2024-09-13)

### Bug Fixes

- add border to color swatches ([#38](https://github.com/sanity-io/color-input/issues/38)) ([4063d7b](https://github.com/sanity-io/color-input/commit/4063d7bf24c3f6aa51743fbf08088628948c1849))
- **deps:** Update non-major ([#60](https://github.com/sanity-io/color-input/issues/60)) ([35723d3](https://github.com/sanity-io/color-input/commit/35723d31eb15bf7d5acc277035267ac22aa1119d))
- display HSL correctly ([#72](https://github.com/sanity-io/color-input/issues/72)) ([6a7123d](https://github.com/sanity-io/color-input/commit/6a7123db28c08b45f81ed7152f1f4fdc74f034e1))

## [3.1.1](https://github.com/sanity-io/color-input/compare/v3.1.0...v3.1.1) (2024-02-20)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#18](https://github.com/sanity-io/color-input/issues/18)) ([2b6537c](https://github.com/sanity-io/color-input/commit/2b6537cd6f4d0abfea1f10367823452a78c57fb8))
- facelift dependencies ([#66](https://github.com/sanity-io/color-input/issues/66)) ([81a20ee](https://github.com/sanity-io/color-input/commit/81a20ee48fdc3578e78ae1a12faa12cd06c8eef5))

## [3.1.0](https://github.com/sanity-io/color-input/compare/v3.0.2...v3.1.0) (2023-05-11)

### Features

- added color list to options ([#36](https://github.com/sanity-io/color-input/issues/36)) ([e3b9281](https://github.com/sanity-io/color-input/commit/e3b928197cc2ee1ac2ca54aabcc1335b14b050ce))

## [3.0.2](https://github.com/sanity-io/color-input/compare/v3.0.1...v3.0.2) (2023-01-04)

### Bug Fixes

- **deps:** applied npx @sanity/plugin-kit inject ([f2635f4](https://github.com/sanity-io/color-input/commit/f2635f48853129fd0e6057a93a927753354a91c0))

## [3.0.1](https://github.com/sanity-io/color-input/compare/v3.0.0...v3.0.1) (2022-11-28)

### Bug Fixes

- creating color in portable text editor works again ([0ab5e86](https://github.com/sanity-io/color-input/commit/0ab5e863e1c747434c39e97f7c049138abad235f))

## [3.0.0](https://github.com/sanity-io/color-input/compare/v2.35.2...v3.0.0) (2022-11-25)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2

### Features

- initial Sanity Studio v3 release ([7f3fc34](https://github.com/sanity-io/color-input/commit/7f3fc34f6056fe60252cf7ef535949da18437578))

### Bug Fixes

- @sanity/ui 1.0.0-beta.31 ([e43966a](https://github.com/sanity-io/color-input/commit/e43966acb4b050268cca6261abfb91a4e19cd791))
- compiled for dev-preview.22 ([7f52515](https://github.com/sanity-io/color-input/commit/7f52515144fcf7699854b1f0a16b4b55f615afe7))
- compiled for sanity 3.0.0-rc.0 ([506ffcc](https://github.com/sanity-io/color-input/commit/506ffcc668a3d3c2b9c95c2c8821839081fe992f))
- crash when creating new color ([379e793](https://github.com/sanity-io/color-input/commit/379e793417a4d3ceca5f099c282dcef8abddd096))
- **deps:** bumped some deps and added semver workflow ([3bc3153](https://github.com/sanity-io/color-input/commit/3bc315323794555961cf8506ac7dd3ce25eaa773))
- **deps:** compile with sanity dev-preview.17 ([c3bfba6](https://github.com/sanity-io/color-input/commit/c3bfba6bfb27c43bdb31fe1f299ee749f8375cc9))
- **deps:** dev-preview.21 ([3ade93b](https://github.com/sanity-io/color-input/commit/3ade93bf6b14934a762c79819ac34bcbdae8919e))
- **deps:** legacy-peer-deps ([057c101](https://github.com/sanity-io/color-input/commit/057c10153ecbd8567c443c5ea12be3dadfadc1b2))
- **deps:** pin dependencies ([#11](https://github.com/sanity-io/color-input/issues/11)) ([71ba471](https://github.com/sanity-io/color-input/commit/71ba471f23c91afa87eb7d76f54cb1022157c4e5))
- **deps:** pin ts version ([6ce3d57](https://github.com/sanity-io/color-input/commit/6ce3d57e8ca415b06b0cc766826ec09fb7c6b40c))
- **deps:** pkg-utils & @sanity/plugin-kit ([c84aefa](https://github.com/sanity-io/color-input/commit/c84aefae2ffc3c7e02ad33411cf243cd8a0669f9))
- **deps:** regenerated package-lock.json ([76a24b1](https://github.com/sanity-io/color-input/commit/76a24b10189dd18885b59c30df7dca780a1e0a55))
- **deps:** sanity ^3.0.0 (works with rc.3) ([0656c0c](https://github.com/sanity-io/color-input/commit/0656c0cf1eef4f2bab4a4353b482a3f4a7ca8ef1))
- **docs:** example usage use defineConfig ([ca7245e](https://github.com/sanity-io/color-input/commit/ca7245e7d75573bb9fcc3445097e3e78be79e903))

## [3.0.0-v3-studio.12](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.11...v3.0.0-v3-studio.12) (2022-11-12)

### Bug Fixes

- crash when creating new color ([379e793](https://github.com/sanity-io/color-input/commit/379e793417a4d3ceca5f099c282dcef8abddd096))
- **deps:** pkg-utils & @sanity/plugin-kit ([c84aefa](https://github.com/sanity-io/color-input/commit/c84aefae2ffc3c7e02ad33411cf243cd8a0669f9))

## [3.0.0-v3-studio.11](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.10...v3.0.0-v3-studio.11) (2022-11-04)

### Bug Fixes

- **deps:** pin dependencies ([#11](https://github.com/sanity-io/color-input/issues/11)) ([71ba471](https://github.com/sanity-io/color-input/commit/71ba471f23c91afa87eb7d76f54cb1022157c4e5))

## [3.0.0-v3-studio.10](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.9...v3.0.0-v3-studio.10) (2022-11-02)

### Bug Fixes

- **docs:** example usage use defineConfig ([ca7245e](https://github.com/sanity-io/color-input/commit/ca7245e7d75573bb9fcc3445097e3e78be79e903))

## [3.0.0-v3-studio.9](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.8...v3.0.0-v3-studio.9) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([506ffcc](https://github.com/sanity-io/color-input/commit/506ffcc668a3d3c2b9c95c2c8821839081fe992f))

## [3.0.0-v3-studio.8](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.7...v3.0.0-v3-studio.8) (2022-10-27)

### Bug Fixes

- @sanity/ui 1.0.0-beta.31 ([e43966a](https://github.com/sanity-io/color-input/commit/e43966acb4b050268cca6261abfb91a4e19cd791))

## [3.0.0-v3-studio.7](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-10-27)

### Bug Fixes

- compiled for dev-preview.22 ([7f52515](https://github.com/sanity-io/color-input/commit/7f52515144fcf7699854b1f0a16b4b55f615afe7))

## [3.0.0-v3-studio.6](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([3ade93b](https://github.com/sanity-io/color-input/commit/3ade93bf6b14934a762c79819ac34bcbdae8919e))

## [3.0.0-v3-studio.5](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-09-15)

### Bug Fixes

- **deps:** compile with sanity dev-preview.17 ([c3bfba6](https://github.com/sanity-io/color-input/commit/c3bfba6bfb27c43bdb31fe1f299ee749f8375cc9))

## [3.0.0-v3-studio.4](https://github.com/sanity-io/color-input/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-09-14)

### Bug Fixes

- **deps:** bumped some deps and added semver workflow ([3bc3153](https://github.com/sanity-io/color-input/commit/3bc315323794555961cf8506ac7dd3ce25eaa773))
- **deps:** legacy-peer-deps ([057c101](https://github.com/sanity-io/color-input/commit/057c10153ecbd8567c443c5ea12be3dadfadc1b2))
- **deps:** pin ts version ([6ce3d57](https://github.com/sanity-io/color-input/commit/6ce3d57e8ca415b06b0cc766826ec09fb7c6b40c))
- **deps:** regenerated package-lock.json ([76a24b1](https://github.com/sanity-io/color-input/commit/76a24b10189dd18885b59c30df7dca780a1e0a55))
