# sanity-plugin-dashboard-widget-document-list

## 4.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 4.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 4.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 4.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

### Patch Changes

- Updated dependencies [[`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6)]:
  - @sanity/dashboard@7.0.0

## 3.0.26

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The document list widget now loads on demand with its own loading state, so the Studio preview internals it uses are no longer loaded with the dashboard config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.

- [#2340](https://github.com/sanity-io/plugins/pull/2340) [`96afa6e`](https://github.com/sanity-io/plugins/commit/96afa6ef780c40e3baffef47d354867c752a4726) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `lodash-es` dependency. The `intersection` and `uniqBy` calls are replaced with native array methods.

## 3.0.25

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 3.0.24

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 3.0.23

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 3.0.22

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 3.0.21

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 3.0.20

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 3.0.19

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 3.0.18

## 3.0.17

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 3.0.16

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 3.0.15

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 3.0.14

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 3.0.13

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 3.0.12

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 3.0.11

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 3.0.10

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 3.0.9

## 3.0.8

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 3.0.7

## 3.0.6

## 3.0.5

## 3.0.4

## 3.0.3

### Patch Changes

- [#1083](https://github.com/sanity-io/plugins/pull/1083) [`7e65764`](https://github.com/sanity-io/plugins/commit/7e65764c026879d6156e49d8380e3bd6d85f0697) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update lodash monorepo to ^4.18.1

## 3.0.2

## 3.0.1

## 3.0.0

### Major Changes

- [#977](https://github.com/sanity-io/plugins/pull/977) [`52d3d1c`](https://github.com/sanity-io/plugins/commit/52d3d1cb2c79ae78d5d2d505e9303532e2c827e7) Thanks [@stipsan](https://github.com/stipsan)! - Port sanity-plugin-dashboard-widget-document-list to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18.3 || ^19)
  - **react-dom 19.2+ required**: `react-dom` is now a required peer dependency
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **@sanity/dashboard v5+ required**: The `@sanity/dashboard` peer dependency range is now ^5 || ^6 (previously ^4 || ^5)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=18)

### Patch Changes

- Updated dependencies [[`52d3d1c`](https://github.com/sanity-io/plugins/commit/52d3d1cb2c79ae78d5d2d505e9303532e2c827e7)]:
  - @sanity/dashboard@6.0.0

## [2.1.3](https://github.com/sanity-io/dashboard-widget-document-list/compare/v2.1.2...v2.1.3) (2026-01-07)

### Bug Fixes

- **deps:** allow v5 studio peer deps ([#30](https://github.com/sanity-io/dashboard-widget-document-list/issues/30)) ([8a077cf](https://github.com/sanity-io/dashboard-widget-document-list/commit/8a077cfd3786ea324c9ba176abcc8066078089d6))

## [2.1.2](https://github.com/sanity-io/dashboard-widget-document-list/compare/v2.1.1...v2.1.2) (2025-12-29)

### Bug Fixes

- **deps:** allow studio v5 in peer deps ranges ([#31](https://github.com/sanity-io/dashboard-widget-document-list/issues/31)) ([e14bffb](https://github.com/sanity-io/dashboard-widget-document-list/commit/e14bffb71667122e37fae6198b2a56a64136721b))

## [2.1.1](https://github.com/sanity-io/dashboard-widget-document-list/compare/v2.1.0...v2.1.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 peer dep ranges ([a7c4a68](https://github.com/sanity-io/dashboard-widget-document-list/commit/a7c4a68fb907459e278b7f6d1e63b44dfc84c72b))

## [2.1.0](https://github.com/sanity-io/dashboard-widget-document-list/compare/v2.0.0...v2.1.0) (2025-03-07)

### Features

- add react 19 to peer deps ([7a2a8d2](https://github.com/sanity-io/dashboard-widget-document-list/commit/7a2a8d23efeb3b2de51b6c0b50f5d34ac77fbe26))

## [2.0.0](https://github.com/sanity-io/dashboard-widget-document-list/compare/v1.0.1...v2.0.0) (2024-08-01)

### ⚠ BREAKING CHANGES

- upgrade dependencies (#24)

### Bug Fixes

- upgrade dependencies ([#24](https://github.com/sanity-io/dashboard-widget-document-list/issues/24)) ([2d1563f](https://github.com/sanity-io/dashboard-widget-document-list/commit/2d1563f8f6f319c55e1ba58dfe6534c3da03828e))

## [1.0.1](https://github.com/sanity-io/dashboard-widget-document-list/compare/v1.0.0...v1.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity 3.0.0-rc.3 ([9f54f74](https://github.com/sanity-io/dashboard-widget-document-list/commit/9f54f74d4888a2e1f3b95f71f8cd70353b96713a))

## [1.0.0](https://github.com/sanity-io/dashboard-widget-document-list/compare/v0.0.13...v1.0.0) (2022-11-17)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2
- this version no longer works in Studio V2

### Features

- **deps:** @sanity/dashboard ([5b80892](https://github.com/sanity-io/dashboard-widget-document-list/commit/5b808927e18323eea17f3f5f0f8dcd8a14c961fd))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([aefbd25](https://github.com/sanity-io/dashboard-widget-document-list/commit/aefbd250b024a1ffc9d339f48c332bbb2332e9b4))
- initial Sanity Studio v3 ([bf8683a](https://github.com/sanity-io/dashboard-widget-document-list/commit/bf8683aa4c84d7c6415101766b7466b99a8fd5b1))
- initial studio v3 version ([6ae5a46](https://github.com/sanity-io/dashboard-widget-document-list/commit/6ae5a4644ec8444ec2738bdad07cc350e0363a82))

### Bug Fixes

- added workflow so it can be triggered from v3 ([1fcacd7](https://github.com/sanity-io/dashboard-widget-document-list/commit/1fcacd76267754c7a8c8480ceb04d10c3fda981b))
- compiled for sanity 3.0.0-rc.0 ([52525df](https://github.com/sanity-io/dashboard-widget-document-list/commit/52525dfc2cc946e321a7e521dbb25a5e5b3a267a))
- **deps:** dev-preview.21 ([c62accc](https://github.com/sanity-io/dashboard-widget-document-list/commit/c62accca57576d879d06d9def967e7b3d6d6a0f3))
- **deps:** dev-preview.22 ([77386ce](https://github.com/sanity-io/dashboard-widget-document-list/commit/77386ce9ec3d9b9de0f52bd3fc30e695e51c329f))
- **deps:** pkg-utils & @sanity/plugin-kit ([67c68e1](https://github.com/sanity-io/dashboard-widget-document-list/commit/67c68e1d9f15a34d3f63ffc5647da0515a6a4cac))
- **deps:** update deps and added semver workflow ([4e5a57b](https://github.com/sanity-io/dashboard-widget-document-list/commit/4e5a57b0559be121261194e89f69862134e6bf49))
- typo ([3929617](https://github.com/sanity-io/dashboard-widget-document-list/commit/39296177e02b56c4748eff1fcaabcd275e746c06))

## [3.0.0-v3-studio.7](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([67c68e1](https://github.com/sanity-io/dashboard-widget-document-list/commit/67c68e1d9f15a34d3f63ffc5647da0515a6a4cac))

## [3.0.0-v3-studio.6](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([52525df](https://github.com/sanity-io/dashboard-widget-document-list/commit/52525dfc2cc946e321a7e521dbb25a5e5b3a267a))

## [3.0.0-v3-studio.5](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-10-27)

### Bug Fixes

- **deps:** dev-preview.22 ([77386ce](https://github.com/sanity-io/dashboard-widget-document-list/commit/77386ce9ec3d9b9de0f52bd3fc30e695e51c329f))

## [3.0.0-v3-studio.4](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([c62accc](https://github.com/sanity-io/dashboard-widget-document-list/commit/c62accca57576d879d06d9def967e7b3d6d6a0f3))

## [3.0.0-v3-studio.3](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.2...v3.0.0-v3-studio.3) (2022-09-15)

### Features

- **deps:** @sanity/dashboard ([5b80892](https://github.com/sanity-io/dashboard-widget-document-list/commit/5b808927e18323eea17f3f5f0f8dcd8a14c961fd))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([aefbd25](https://github.com/sanity-io/dashboard-widget-document-list/commit/aefbd250b024a1ffc9d339f48c332bbb2332e9b4))

## [3.0.0-v3-studio.2](https://github.com/sanity-io/dashboard-widget-document-list/compare/v3.0.0-v3-studio.1...v3.0.0-v3-studio.2) (2022-09-14)

### Bug Fixes

- **deps:** update deps and added semver workflow ([4e5a57b](https://github.com/sanity-io/dashboard-widget-document-list/commit/4e5a57b0559be121261194e89f69862134e6bf49))
