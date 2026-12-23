# sanity-plugin-google-translate

## 5.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 5.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 5.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 5.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 4.0.20

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The translate input now loads on demand with its own loading state, so the Studio form internals it uses are no longer loaded with the plugin config.

## 4.0.19

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 4.0.18

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 4.0.17

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 4.0.16

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 4.0.15

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 4.0.14

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 4.0.13

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 4.0.12

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 4.0.11

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 4.0.10

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 4.0.9

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 4.0.8

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 4.0.7

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 4.0.6

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 4.0.5

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 4.0.4

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 4.0.3

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 4.0.2

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 4.0.1

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 4.0.0

### Major Changes

- [#906](https://github.com/sanity-io/plugins/pull/906) [`7af01cc`](https://github.com/sanity-io/plugins/commit/7af01cc02b854fc5130d368dedff5228be6a2556) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Port sanity-plugin-google-translate to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The plugin is now optimized with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19
  - **styled-components 6.1+ required**: Peer dependency on styled-components ^6.1

## [3.0.3](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v3.0.2...v3.0.3) (2025-12-29)

### Bug Fixes

- update package.json and package-lock.json to support Sanity v5 ([#27](https://github.com/sanity-io/sanity-plugin-google-translate/issues/27)) ([b3eaeee](https://github.com/sanity-io/sanity-plugin-google-translate/commit/b3eaeeeb032da5666bce955ac2f84473d6b147d5))

## [3.0.2](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v3.0.1...v3.0.2) (2025-07-10)

### Bug Fixes

- **deps:** bump icons ([2e8606b](https://github.com/sanity-io/sanity-plugin-google-translate/commit/2e8606b3b41e2537f78a797ba9b87966da0688cd))

## [3.0.1](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v3.0.0...v3.0.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 peer dep ranges ([91a003c](https://github.com/sanity-io/sanity-plugin-google-translate/commit/91a003c01d86a181665807e3585c3f230816f78a))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v2.0.0...v3.0.0) (2023-04-04)

### ⚠ BREAKING CHANGES

- First new version of v3-compatible plugin

### Features

- force new release ([7af61d9](https://github.com/sanity-io/sanity-plugin-google-translate/commit/7af61d93a0348c63011b2391cf4df83555eb16b1))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v2.0.0...v3.0.0) (2023-04-04)

### ⚠ BREAKING CHANGES

- First new version of v3-compatible plugin

### Features

- force new release ([7af61d9](https://github.com/sanity-io/sanity-plugin-google-translate/commit/7af61d93a0348c63011b2391cf4df83555eb16b1))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v2.0.0...v3.0.0) (2023-04-04)

### ⚠ BREAKING CHANGES

- First new version of v3-compatible plugin

### Features

- force new release ([7af61d9](https://github.com/sanity-io/sanity-plugin-google-translate/commit/7af61d93a0348c63011b2391cf4df83555eb16b1))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-google-translate/compare/v1.0.0...v2.0.0) (2023-04-04)

### ⚠ BREAKING CHANGES

- First new version of v3-compatible plugin

### Features

- force new release ([732b9d5](https://github.com/sanity-io/sanity-plugin-google-translate/commit/732b9d5a0864ce7acd800de53f411289db70fe57))

## 1.0.0 (2023-04-04)

### ⚠ BREAKING CHANGES

- First new version of v3-compatible plugin

### Features

- begin v3 upgrade ([86646ed](https://github.com/sanity-io/sanity-plugin-google-translate/commit/86646ed26e69325b2c78561b9135986b4cca6e57))
- complete input, readme, update plugin-kit ([0901d62](https://github.com/sanity-io/sanity-plugin-google-translate/commit/0901d622b29f82ad10a727ef017833bcd2ffd187))
- rap up work on new plugin ([91561fa](https://github.com/sanity-io/sanity-plugin-google-translate/commit/91561fa1ac6a99380cf2c1b2ef16ba744bceb086))

### Bug Fixes

- build settings ([15a48ed](https://github.com/sanity-io/sanity-plugin-google-translate/commit/15a48ede35d7cf582c7d3e89d0bfe5fa45d76445))
- remove old/temp files ([f85ad9b](https://github.com/sanity-io/sanity-plugin-google-translate/commit/f85ad9bc9072bff330289b9842bf3508c93cc917))

## [1.0.2](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.0.1...v1.0.2) (2023-02-09)

### Bug Fixes

- add a package lock ([a7703cd](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/a7703cdbde1cc0b09b4d66624327c4713efb5643))
- add api version to useClient ([cf3451f](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/cf3451f7aff25e1d683c2d96d8587f7d3057466d))
- downgrade semantic release ([4ae8a7b](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/4ae8a7bb0035e970c61c72bbe67522e59362f713))
- go live ([c1fc363](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/c1fc363799d3d6f5c484244edad0fd4de4df197b))
- inject ([c54e564](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/c54e564707660a364b08920e5b364519465ae25e))
- inject latest ([58175fe](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/58175fec34d4392a8424ce28ff3e2f50615e4e69))
- remove parcel cache ([126bcdf](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/126bcdf949a5bd64a91ac71e4ac6ff5b6a69844d))
- update plugin config ([24c1add](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/24c1add389be2bcbd222b3698b077c4e047f1afe))

## [1.0.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.0.0...v1.0.1) (2022-12-13)

### Bug Fixes

- update deps to v3 studio ([fb0c225](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/fb0c2259e99deb28af0af84353471f7e60759a15))
- update package-lock ([45b3faf](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/45b3faf195bf4c44200b313fa755847d915a3e1e))
- update packages ([72c518c](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/72c518cc4b8d11528a546c5be1c66285ecff3f3f))

## 1.0.0 (2022-11-17)

### Features

- release ([5f6a76c](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/5f6a76c8621d8b13d60d567f8f2449aaff775568))
- remove dry run and do first release ([33359be](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/33359bed43a8a69296fbb62c2d8ad3abbae17217))
