# sanity-plugin-hotspot-array

## 6.0.5

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update dependency `motion` to `^15.0.4`

## 6.0.4

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 6.0.3

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 6.0.2

### Patch Changes

- [#2553](https://github.com/sanity-io/plugins/pull/2553) [`35c3255`](https://github.com/sanity-io/plugins/commit/35c3255d41b7b1e030856964139ab4a56d7cdd00) Thanks [@stipsan](https://github.com/stipsan)! - Accept Studio v7's `@sanity/util` alongside v6 (`^6.28.0 || ^7.0.0`), so a v7 Studio no longer installs a v6 copy of it for the plugin

## 6.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 6.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 5.0.26

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - `ImageHotspotArray` now loads its implementation on demand with its own loading state, so the Studio internals it uses are no longer loaded with the plugin config.

## 5.0.25

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/image-url to ^2.2.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 5.0.24

### Patch Changes

- [#2306](https://github.com/sanity-io/plugins/pull/2306) [`fb78bd7`](https://github.com/sanity-io/plugins/commit/fb78bd7d6ee504af2275cedd7fac32ea106b0fbc) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.10.1

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 5.0.23

### Patch Changes

- [#2220](https://github.com/sanity-io/plugins/pull/2220) [`567479a`](https://github.com/sanity-io/plugins/commit/567479a4cf58665c1a195307226b5a91e118ec47) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.3.0

## 5.0.22

### Patch Changes

- [#2198](https://github.com/sanity-io/plugins/pull/2198) [`c905155`](https://github.com/sanity-io/plugins/commit/c905155393631a2d2468ae160037c81588e45069) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.2.0

## 5.0.21

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 5.0.20

### Patch Changes

- [#2164](https://github.com/sanity-io/plugins/pull/2164) [`222ad55`](https://github.com/sanity-io/plugins/commit/222ad55b7cb8a42c19b830b59f70612778e36de8) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency motion to ^14.1.0

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 5.0.19

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2109](https://github.com/sanity-io/plugins/pull/2109) [`5bd1c62`](https://github.com/sanity-io/plugins/commit/5bd1c621dd7d4b150be1fbdfd527c11ca348b848) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to v14

## 5.0.18

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 5.0.17

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 5.0.16

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

## 5.0.15

### Patch Changes

- [#1896](https://github.com/sanity-io/plugins/pull/1896) [`908de62`](https://github.com/sanity-io/plugins/commit/908de62920bfcf73dc59ef4a7eb178b438bacac2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.1.0

## 5.0.14

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/util to ^6.9.1 and @sanity/ui to ^4.0.1

## 5.0.13

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 5.0.12

### Patch Changes

- [#1789](https://github.com/sanity-io/plugins/pull/1789) [`9628df4`](https://github.com/sanity-io/plugins/commit/9628df4c198f066e5ff92da8e0ddfebc85f25939) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.43.0

## 5.0.11

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- [#1707](https://github.com/sanity-io/plugins/pull/1707) [`5eb902e`](https://github.com/sanity-io/plugins/commit/5eb902e0bca64962bd284c7675e9e9704ea372bd) Thanks [@stipsan](https://github.com/stipsan)! - Replace eslint exhaustive-deps suppressions with oxlint equivalents for React Compiler

## 5.0.10

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 5.0.9

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 5.0.8

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 5.0.7

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 5.0.6

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 5.0.5

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 5.0.4

### Patch Changes

- [#1480](https://github.com/sanity-io/plugins/pull/1480) [`4c8ee7a`](https://github.com/sanity-io/plugins/commit/4c8ee7a1095c54e9698ab4d19cb922c1fb4c3dd8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.42.2

## 5.0.3

### Patch Changes

- [#1426](https://github.com/sanity-io/plugins/pull/1426) [`f9b7ed3`](https://github.com/sanity-io/plugins/commit/f9b7ed3bb2f2488781fff5a8f7ec32fbcbe72449) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.41.0

- [#1434](https://github.com/sanity-io/plugins/pull/1434) [`a3f4b12`](https://github.com/sanity-io/plugins/commit/a3f4b12bda72238818db068d70ba8f15bc306f79) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.42.0

## 5.0.2

### Patch Changes

- [#1130](https://github.com/sanity-io/plugins/pull/1130) [`2aca10f`](https://github.com/sanity-io/plugins/commit/2aca10ffaa129c3338df24206180bfc2f14f9e8f) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Replace `framer-motion` with `motion/react` in the hotspot spot component.

## 5.0.1

### Patch Changes

- [#1083](https://github.com/sanity-io/plugins/pull/1083) [`7e65764`](https://github.com/sanity-io/plugins/commit/7e65764c026879d6156e49d8380e3bd6d85f0697) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update lodash monorepo to ^4.18.1

## 5.0.0

### Major Changes

- [#969](https://github.com/sanity-io/plugins/pull/969) [`ef85699`](https://github.com/sanity-io/plugins/commit/ef85699132bca8c3a0aea772719cff70ec14b7c6) Thanks [@stipsan](https://github.com/stipsan)! - Port sanity-plugin-hotspot-array to the Sanity plugins monorepo

  This major release includes breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **react-dom 19.2+ required**: `react-dom` is now a required peer dependency

  Other changes:

  - **Sanity Studio v5 support restored**: The `sanity` peer dependency range is now `^5 || ^6.0.0-0` (v4.0.0 required `^6`)
  - **Node.js 20.19+ supported**: The engines range is now `>=20.19 <22 || >=22.12` (previously `>=22.12`)

## [4.0.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v3.0.2...v4.0.0) (2026-06-11)

### ⚠ BREAKING CHANGES

- sanity v4/v5 and react 18 are no longer supported. The
  peer dependencies now require sanity ^6 and react ^19.2, node >=22.12 is
  required, and the package is now ESM-only.

- chore: add sanity.cli.ts required by sanity v6 CLI

- chore!: remove sanity v2 incompatible-plugin shim
- v2-incompatible.js and sanity.json are no longer
  shipped, and @sanity/incompatible-plugin was removed as a dependency.
  The sanityV2Json check is disabled in plugin-kit's verifyPackage config.

### Features

- require sanity v6, react ^19.2 and node >=22.12 ([#47](https://github.com/sanity-io/sanity-plugin-hotspot-array/issues/47)) ([7141334](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/71413348be38aa2c0b863c4d8a97f6f06b7685b9))

## [3.0.2](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v3.0.1...v3.0.2) (2025-12-18)

### Bug Fixes

- **deps:** make peer dependencies include sanity 5.x ([#42](https://github.com/sanity-io/sanity-plugin-hotspot-array/issues/42)) ([00d2d5e](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/00d2d5e9ff2b3e52258687b50ecefe3763ee3b68))

## [3.0.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v3.0.0...v3.0.1) (2025-08-14)

### Bug Fixes

- allow v20 in node engines ([453cb0d](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/453cb0d155ec9c844f2df6af281ce1fef295ee9d))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.2.1...v3.0.0) (2025-08-12)

### ⚠ BREAKING CHANGES

- require sanity v4
- require node v20 or later

### Bug Fixes

- `@sanity/ui` should be a regular dependency ([ab33b35](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/ab33b3581f836951d353926d7f4c51a8f6337f3c))
- **deps:** update non-major deps ([88be932](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/88be9328b4d13c2ca502cdf1c1b369372d781727))
- require node v20 or later ([030b0df](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/030b0dfd33a8b218f8bd9e2bd108f2d8c233faed))
- require sanity v4 ([172ab01](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/172ab01b0c6be4caa955c86305d756d3778d35fa))
- styled-components isn't actually used directly ([803fdc2](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/803fdc2a8c067f94698b16e203209460f93e3558))

## [2.2.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.2.0...v2.2.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#36](https://github.com/sanity-io/sanity-plugin-hotspot-array/issues/36)) ([a9e54ff](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/a9e54ff809cd8b6054098d681e35f534d09e190a))

## [2.2.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.1.2...v2.2.0) (2025-03-07)

### Features

- add react 19 to peer deps ([646c253](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/646c25367c2fcdd4941dc82b89123a1bb1a6a2a8))

## [2.1.2](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.1.1...v2.1.2) (2024-12-04)

### Bug Fixes

- reverse negated condition ([bb0d315](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/bb0d3153ebf2bf9a67e2b07808a0259a6cf332be))

## [2.1.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.1.0...v2.1.1) (2024-11-19)

### Bug Fixes

- prevent tooltip from resetting tooltip position ([b9ec268](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/b9ec268363957ec60304fc9f1dcc99d194b55893))

## [2.1.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.0.1...v2.1.0) (2024-10-15)

### Features

- support initial values ([d9cd56c](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/d9cd56c83f4cf36ae296bbc0a56aca9cb8478446))
- support initial values in image click ([b92c1f8](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/b92c1f892ec168da9c50af1f3df0540ce54a1080))

### Bug Fixes

- package lock weirdness ([da28862](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/da2886248b30bf9f30602606d9f938d93831d1a0))

## [2.0.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v2.0.0...v2.0.1) (2024-10-09)

### Bug Fixes

- **deps:** upgrade `@sanity/asset-utils` to ^2 ([#29](https://github.com/sanity-io/sanity-plugin-hotspot-array/issues/29)) ([7c0c19d](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/7c0c19d5eba0ac54bb27721a6706a3b2fbe36630))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v1.0.1...v2.0.0) (2024-04-17)

### ⚠ BREAKING CHANGES

- @sanity/ui ^2 and styled-components ^6.1 are new peer deps

* New updated build process using our latest `@sanity/pkg-utils`
* Updated to use `@sanity/ui` v2
* Updated `@sanity/image-url` to v1.0.2 for compatibilty with newer `@sanity/client`s
* Upgraded `framer-motion` to v11
* Switched to `lodash-es`
* Updated dev deps for updated local dev (internal)

### Features

- v2; updated plugin with updated compatibilty ([#22](https://github.com/sanity-io/sanity-plugin-hotspot-array/issues/22)) ([0af19be](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/0af19bee25a61d0e6b5ca4005fc3ccca33cbc3ef))

## [1.0.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v1.0.0...v1.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity ^3.0.0 (works with rc.3) ([8fa35e3](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/8fa35e30633edd97a9e437a2cf130373b6ca3e61))

## [1.0.0](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v0.0.8...v1.0.0) (2022-11-16)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio V2.
  It is built for sanity 3.0.0-rc.2 ->

### Features

- initial Sanity Studio V3 release ([4c6be44](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/4c6be44a9dd62d776d633ac493264bd6478109df))
- initial v3 version ([df513e8](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/df513e8597862226af5464b2411cc925c0a05744))

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([3fd605f](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/3fd605f993de5631410ed7e25d55af39d9f36cca))
- **deps:** pkg-utils & @sanity/plugin-kit ([1f23928](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/1f239289bddaede28ad5098bdcfeb98fd87eeb76))

## [0.1.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v0.1.0-v3-studio.2...v0.1.0-v3-studio.3) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([1f23928](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/1f239289bddaede28ad5098bdcfeb98fd87eeb76))

## [0.1.0-v3-studio.2](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v0.1.0-v3-studio.1...v0.1.0-v3-studio.2) (2022-11-03)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([3fd605f](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/3fd605f993de5631410ed7e25d55af39d9f36cca))

## [0.1.0-v3-studio.1](https://github.com/sanity-io/sanity-plugin-hotspot-array/compare/v0.0.8...v0.1.0-v3-studio.1) (2022-10-31)

### Features

- initial v3 version ([df513e8](https://github.com/sanity-io/sanity-plugin-hotspot-array/commit/df513e8597862226af5464b2411cc925c0a05744))
