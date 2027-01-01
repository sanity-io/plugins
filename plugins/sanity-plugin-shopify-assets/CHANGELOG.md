# sanity-plugin-shopify-assets

## 3.0.4

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update `video.js` to v8, `pretty-bytes` to v7, `pretty-ms` to v10 and `react-infinite-scroll-component` to v7

## 3.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 3.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 3.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 3.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 2.1.4

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The Shopify asset diff now loads on demand with its own loading state, so the Studio diff internals it uses are no longer loaded with the schema.

## 2.1.3

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 2.1.2

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 2.1.1

### Patch Changes

- [#2261](https://github.com/sanity-io/plugins/pull/2261) [`854288a`](https://github.com/sanity-io/plugins/commit/854288a9f0c00263deadc58d9f7c05f1a174a673) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Replace `axios` with the native `fetch` API. In-flight asset requests are now aborted when a newer search supersedes them.

## 2.1.0

### Minor Changes

- [#2062](https://github.com/sanity-io/plugins/pull/2062) [`2c565d0`](https://github.com/sanity-io/plugins/commit/2c565d02c5d82968a4ca81c1641478b4b73fad3a) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Add an optional `dataset` setting on the plugin and on `shopify.asset` fields so asset requests can use the dataset connected to Shopify. A field value overrides the plugin value, and `dataset` and `shopifyDomain` can be overridden independently. When neither is set, requests keep using the active Studio dataset.

## 2.0.20

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 2.0.19

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 2.0.18

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 2.0.17

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 2.0.16

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 2.0.15

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 2.0.14

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update axios to ^1.19.0 and @sanity/ui to ^4.0.1

## 2.0.13

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 2.0.12

### Patch Changes

- [#1231](https://github.com/sanity-io/plugins/pull/1231) [`6e2d73a`](https://github.com/sanity-io/plugins/commit/6e2d73a5b8067a69610ffd2d8c40ab278b98e15f) Thanks [@stipsan](https://github.com/stipsan)! - Harden the Shopify asset input and picker: safely read `shopifyDomain` when `options` is undefined, mount the Video.js player on an element it owns so the preview renders reliably and is disposed on unmount instead of leaking, open the Shopify admin link with `noopener,noreferrer`, stop mutating search-result objects on select, and URL-encode `shop`/`cursor` query params

## 2.0.11

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 2.0.10

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 2.0.9

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 2.0.8

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 2.0.7

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 2.0.6

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 2.0.5

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 2.0.4

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 2.0.3

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 2.0.2

### Patch Changes

- [#1446](https://github.com/sanity-io/plugins/pull/1446) [`efb2556`](https://github.com/sanity-io/plugins/commit/efb25564fce4ced8c6488772ca4dd4261b498e95) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency axios to ^1.18.1

## 2.0.1

### Patch Changes

- [#1301](https://github.com/sanity-io/plugins/pull/1301) [`0ae4670`](https://github.com/sanity-io/plugins/commit/0ae46700585f4b91e133f02f0ce688b604482e5f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

- [#1308](https://github.com/sanity-io/plugins/pull/1308) [`473a607`](https://github.com/sanity-io/plugins/commit/473a6078bb35f0328da1549cf11c17b2d3cc66f4) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency axios to ^1.18.0

- [#1319](https://github.com/sanity-io/plugins/pull/1319) [`b1d1952`](https://github.com/sanity-io/plugins/commit/b1d1952026bede5c7e44ab00b4045f4b9bed0f92) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency pretty-bytes to ^6.1.1

- [#1323](https://github.com/sanity-io/plugins/pull/1323) [`c502e3b`](https://github.com/sanity-io/plugins/commit/c502e3b7e7ecac673629776184aceff64468f564) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-infinite-scroll-component to ^6.1.1

- [#1324](https://github.com/sanity-io/plugins/pull/1324) [`7db3761`](https://github.com/sanity-io/plugins/commit/7db3761bb1a594de526200e080cf2a084926af1c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-photo-album to ^2.4.1

- [#1332](https://github.com/sanity-io/plugins/pull/1332) [`e2aa3d5`](https://github.com/sanity-io/plugins/commit/e2aa3d5a7cf0f7bb3e5cf67d9a21b1b19074d03f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency video.js to ^7.21.7

## 2.0.0

### Major Changes

- [#976](https://github.com/sanity-io/plugins/pull/976) [`0cccf18`](https://github.com/sanity-io/plugins/commit/0cccf1808d4e7a3be1a612ca194e5269e8b8aff7) Thanks [@thebiggianthead](https://github.com/thebiggianthead), [@rexxars](https://github.com/rexxars), [@RitaDias](https://github.com/RitaDias), [@stipsan](https://github.com/stipsan), [@bjoerge](https://github.com/bjoerge), [@KJHeartbreaker](https://github.com/KJHeartbreaker), [@Mtillmann](https://github.com/Mtillmann), [@tobiasvielmetter](https://github.com/tobiasvielmetter)! - Port sanity-plugin-shopify-assets to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18.3 || ^19)
  - **react-dom 19.2+ required**: `react-dom` is now a required peer dependency
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **styled-components 6.1+ required**: Minimum styled-components version is now 6.1 (previously ^6)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=14)
  - **Sanity v2 compatibility removed**: The legacy `sanity.json`, `v2-incompatible.js`, and `@sanity/incompatible-plugin` shims are no longer shipped
  - **@sanity/ui v3**: The UI components now build against @sanity/ui v3 and the v2 theme API

## [1.2.3](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.2.2...v1.2.3) (2025-12-29)

### Bug Fixes

- **deps:** allow studio v5 in peer deps ranges ([e4d1b40](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/e4d1b40dcb79db6a9e36f0096582ae9639c3cad2))

## [1.2.2](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.2.1...v1.2.2) (2025-10-30)

### Bug Fixes

- add Bearer token authentication for improved reliability ([#19](https://github.com/sanity-io/sanity-plugin-shopify-assets/issues/19)) ([dc964be](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/dc964be843e4646c9c0c6a2e0edaaff04e4255aa))

## [1.2.1](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.2.0...v1.2.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges update-browserslist-db and typescript to latest ([#16](https://github.com/sanity-io/sanity-plugin-shopify-assets/issues/16)) ([5c3483f](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/5c3483f57625ca9c7c3eada1dd326ee8ead338df))

## [1.2.0](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.1.0...v1.2.0) (2025-03-07)

### Features

- add react 19 to peer deps ([10070d3](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/10070d3052264cd26e2ee8c0ab84e43a30fe62a6))

## [1.1.0](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.0.2...v1.1.0) (2023-03-02)

### Features

- strict schema support ([6ebc010](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/6ebc010f1eea557dc6a8af56ff04d1f2914c2a12))

## [1.0.2](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.0.1...v1.0.2) (2023-02-08)

### Bug Fixes

- **chore:** fix api endpoint ([d38a393](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/d38a39320d7e78b1ff2e90d4fea75aa1b617f7bb))

## [1.0.1](https://github.com/sanity-io/sanity-plugin-shopify-assets/compare/v1.0.0...v1.0.1) (2023-01-19)

### Bug Fixes

- **chore:** correct dataset use ([7322db0](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/7322db00b6a6c475ec76a2c5992db023725c41d9))

## 1.0.0 (2023-01-16)

### Features

- initial release ([72f5b5b](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/72f5b5b840c6e0f8e11c717f5e63906a86e0d116))
- initial version of the input component ([5600767](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/56007674bdc27e722b3761d07ea2b9e111b2f23e))
- initial version of the input component ([a800be2](https://github.com/sanity-io/sanity-plugin-shopify-assets/commit/a800be2130038ab5ff43cc11dfce3324d57f9236))
