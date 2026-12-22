# @sanity/rich-date-input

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

## 4.1.13

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The rich date input now loads on demand with its own loading state, so the Studio form internals it uses are no longer loaded with the schema.

## 4.1.12

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 4.1.11

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 4.1.10

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 4.1.9

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 4.1.8

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 4.1.7

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 4.1.6

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 4.1.5

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 4.1.4

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 4.1.3

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 4.1.2

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- [#1707](https://github.com/sanity-io/plugins/pull/1707) [`5eb902e`](https://github.com/sanity-io/plugins/commit/5eb902e0bca64962bd284c7675e9e9704ea372bd) Thanks [@stipsan](https://github.com/stipsan)! - Replace deprecated Autocomplete `popover.boundaryElement` with `floatingBoundary`/`referenceBoundary`

## 4.1.1

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 4.1.0

### Minor Changes

- [#1569](https://github.com/sanity-io/plugins/pull/1569) [`1d5f733`](https://github.com/sanity-io/plugins/commit/1d5f73373bd7adabf2ca552fead9af4b2958a83e) Thanks [@stipsan](https://github.com/stipsan)! - Update `date-fns` to v4 and replace the community `date-fns-tz` package with the official `@date-fns/tz` package, matching how Sanity Studio itself now handles time zones. Since these are the same versions the `sanity` package ships, studios no longer bundle a second `date-fns` instance. The time zone list is now derived from the runtime's `Intl` API instead of the static `@vvo/tzdb` database, which keeps it current with the browser and trims the bundle.

## 4.0.12

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 4.0.11

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 4.0.10

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 4.0.9

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 4.0.8

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 4.0.7

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 4.0.6

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 4.0.5

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 4.0.4

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 4.0.3

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 4.0.2

### Patch Changes

- [`c06778e`](https://github.com/sanity-io/plugins/commit/c06778e2acf304bdb7b57a306edca11eaeeb8800) Thanks [@stipsan](https://github.com/stipsan)! - Fix crash on `sanity@5.3.0`

## 4.0.1

### Patch Changes

- [#395](https://github.com/sanity-io/plugins/pull/395) [`ea217b7`](https://github.com/sanity-io/plugins/commit/ea217b7e6d3b3483b2216972b3e746e1d073c2dc) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

- [#396](https://github.com/sanity-io/plugins/pull/396) [`f9d7bcf`](https://github.com/sanity-io/plugins/commit/f9d7bcf4fad8eac7a89e9bc5fdb4123a1fa552a2) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @vvo/tzdb to ^6.198.0

## 4.0.0

### Major Changes

- [#392](https://github.com/sanity-io/plugins/pull/392) [`3e095e0`](https://github.com/sanity-io/plugins/commit/3e095e07461204f68a0427ebb7184816dc6f0e56) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Migrate plugin to monorepo with React Compiler support, ESM-only, and Sanity Studio v5 baseline.

  ## Breaking Changes
  - **ESM-only**: This package now ships as ESM-only. CommonJS (CJS) is no longer supported.
  - **Sanity Studio v5 baseline**: The minimum required version of Sanity Studio is now v5.
  - **React 19**: Peer dependency updated to React 19.2.
  - **React Compiler enabled**: The plugin is now compiled with React Compiler for optimized performance.

  ## Migration Guide

  If you're upgrading from v3.x:

  1. Ensure your project is using Sanity Studio v5 or later
  2. Ensure your project is using React 19.2 or later
  3. No code changes required - the API remains the same

## <small>3.0.8 (2025-12-29)</small>

- fix: update package.json and package-lock.json to support Sanity v5 (#29) ([cb042fd](https://github.com/sanity-io/rich-date-input/commit/cb042fd)), closes [#29](https://github.com/sanity-io/rich-date-input/issues/29)

## <small>3.0.7 (2025-12-05)</small>

- fix: add additional group check for timezone value (#21) ([2f34fa4](https://github.com/sanity-io/rich-date-input/commit/2f34fa4)), closes [#21](https://github.com/sanity-io/rich-date-input/issues/21)
- fix: calculate offset dynamically for DST transitions in date display (#26) ([c606a8e](https://github.com/sanity-io/rich-date-input/commit/c606a8e)), closes [#26](https://github.com/sanity-io/rich-date-input/issues/26)
- fix: fix value offset for lint (#28) ([755bf9a](https://github.com/sanity-io/rich-date-input/commit/755bf9a)), closes [#28](https://github.com/sanity-io/rich-date-input/issues/28)
- fix: remove the double label caused by datetimeinput now including its own one (#24) ([99292d6](https://github.com/sanity-io/rich-date-input/commit/99292d6)), closes [#24](https://github.com/sanity-io/rich-date-input/issues/24)
- chore: audit fix deps (#27) ([3662b3d](https://github.com/sanity-io/rich-date-input/commit/3662b3d)), closes [#27](https://github.com/sanity-io/rich-date-input/issues/27)
- Update README.md ([841a93e](https://github.com/sanity-io/rich-date-input/commit/841a93e))

## [3.0.6](https://github.com/sanity-io/rich-date-input/compare/v3.0.5...v3.0.6) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges + update main.yml ([#22](https://github.com/sanity-io/rich-date-input/issues/22)) ([4c9899f](https://github.com/sanity-io/rich-date-input/commit/4c9899fa19946670552a24b5c1e3963c11ed78c4))

## [3.0.5](https://github.com/sanity-io/rich-date-input/compare/v3.0.4...v3.0.5) (2024-12-18)

### Bug Fixes

- make react 19 compatible ([#19](https://github.com/sanity-io/rich-date-input/issues/19)) ([6a55154](https://github.com/sanity-io/rich-date-input/commit/6a551547b79977be1570d2b639f6fbd68f018222))

## [3.0.4](https://github.com/sanity-io/rich-date-input/compare/v3.0.3...v3.0.4) (2024-07-18)

### Bug Fixes

- recalculate offsets for possible DST effects ([#13](https://github.com/sanity-io/rich-date-input/issues/13)) ([5d97007](https://github.com/sanity-io/rich-date-input/commit/5d97007f0ab5efa129c7b9ca916e80bee10d91fe))

## [3.0.3](https://github.com/sanity-io/rich-date-input/compare/v3.0.2...v3.0.3) (2024-06-26)

### Bug Fixes

- **deps:** update deps ([df987ff](https://github.com/sanity-io/rich-date-input/commit/df987ffd8c8eba590782bae6151a229c7868a317))

## [3.0.2](https://github.com/sanity-io/rich-date-input/compare/v3.0.1...v3.0.2) (2024-06-26)

### Bug Fixes

- add missing peer dependency `date-fns` ([9aecf00](https://github.com/sanity-io/rich-date-input/commit/9aecf00400ff26d2e114e824a8248d4eea5fb9a8))

## [3.0.1](https://github.com/sanity-io/rich-date-input/compare/v3.0.0...v3.0.1) (2024-04-14)

### Bug Fixes

- refer to group names for timezone selection as well ([#7](https://github.com/sanity-io/rich-date-input/issues/7)) ([e543f11](https://github.com/sanity-io/rich-date-input/commit/e543f1138703d547b6a56aaf2f4a5e7ad4ffa326))

## 1.0.0 (2023-11-21)

### ⚠ BREAKING CHANGES

- upgrade to v3 (#5)

### Features

- upgrade to v3 ([#5](https://github.com/sanity-io/rich-date-input/issues/5)) ([3893ded](https://github.com/sanity-io/rich-date-input/commit/3893dedf3de4d84312320202e318efcd0a2d4959))
