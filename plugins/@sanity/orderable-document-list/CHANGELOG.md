# @sanity/orderable-document-list

## 3.0.4

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows
- Updated dependencies [[`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739)]:
  - sanity-plugin-utils@3.0.3

## 3.0.3

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package
- Updated dependencies [[`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a)]:
  - sanity-plugin-utils@3.0.2

## 3.0.2

### Patch Changes

- [#2555](https://github.com/sanity-io/plugins/pull/2555) [`228e22c`](https://github.com/sanity-io/plugins/commit/228e22c2b3b22da4b1c52f244340118652430bbc) Thanks [@stipsan](https://github.com/stipsan)! - Fix a type error in the draggable list's item style against Studio v7 builds whose `@sanity/ui` v5 types accept `--*` CSS properties

## 3.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.
- Updated dependencies [[`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e), [`b7b715f`](https://github.com/sanity-io/plugins/commit/b7b715fb9fd40370f0bf468e138659267d9f28d5)]:
  - sanity-plugin-utils@3.0.1

## 3.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

### Patch Changes

- Updated dependencies [[`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6)]:
  - sanity-plugin-utils@3.0.0

## 2.0.32

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The orderable list now loads on demand with its own loading state, so the Studio internals it uses are no longer loaded with the structure config. Document ID helpers now come from `@sanity/client/csm`.
- Updated dependencies [[`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d)]:
  - sanity-plugin-utils@2.0.26

## 2.0.31

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/client to ^8.17.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14
- Updated dependencies [[`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e), [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e), [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e)]:
  - sanity-plugin-utils@2.0.25

## 2.0.30

### Patch Changes

- Updated dependencies [[`80a626b`](https://github.com/sanity-io/plugins/commit/80a626bd5d4ad5657d3d2876651d97c1f0e68905)]:
  - sanity-plugin-utils@2.0.24

## 2.0.29

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5
- Updated dependencies [[`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543)]:
  - sanity-plugin-utils@2.0.23

## 2.0.28

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5
- Updated dependencies [[`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3)]:
  - sanity-plugin-utils@2.0.22

## 2.0.27

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4
- Updated dependencies [[`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30)]:
  - sanity-plugin-utils@2.0.21

## 2.0.26

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0
- Updated dependencies [[`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59)]:
  - sanity-plugin-utils@2.0.20

## 2.0.25

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses
- Updated dependencies [[`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420)]:
  - sanity-plugin-utils@2.0.19

## 2.0.24

### Patch Changes

- Updated dependencies [[`49337b4`](https://github.com/sanity-io/plugins/commit/49337b46a970565cba289c91a21c48f2edbdb077)]:
  - sanity-plugin-utils@2.0.18

## 2.0.23

### Patch Changes

- [#1954](https://github.com/sanity-io/plugins/pull/1954) [`84a1085`](https://github.com/sanity-io/plugins/commit/84a10850f65e0efa8301ea499d15e0a63c79566f) Thanks [@jordanl17](https://github.com/jordanl17)! - Revert to `DocumentStatusIndicator`, as `DocumentVersionsStatusIndicator` only exists in the unreleased `sanity` 6.11 line and broke builds on every released version

## 2.0.22

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

- Updated dependencies [[`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89)]:
  - sanity-plugin-utils@2.0.17

## 2.0.21

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1936](https://github.com/sanity-io/plugins/pull/1936) [`a5b8bdb`](https://github.com/sanity-io/plugins/commit/a5b8bdbc7a500d6ce93fd75de8765a9bdfa0fade) Thanks [@stipsan](https://github.com/stipsan)! - Use `DocumentVersionsStatusIndicator` instead of the deprecated `DocumentStatusIndicator`

- [#1922](https://github.com/sanity-io/plugins/pull/1922) [`22c8082`](https://github.com/sanity-io/plugins/commit/22c8082f6ecc377dd1978267d849113cd2477b49) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to v8

- Updated dependencies [[`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43)]:
  - sanity-plugin-utils@2.0.16

## 2.0.20

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/client to ^7.26.2 and @sanity/ui to ^4.0.1

- Updated dependencies [[`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e)]:
  - sanity-plugin-utils@2.0.15

## 2.0.19

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

- Updated dependencies [[`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8)]:
  - sanity-plugin-utils@2.0.14

## 2.0.18

### Patch Changes

- [#1362](https://github.com/sanity-io/plugins/pull/1362) [`6c2470e`](https://github.com/sanity-io/plugins/commit/6c2470e3193830d719a783eba82b4cb9c5bdb2a6) Thanks [@stipsan](https://github.com/stipsan)! - Replace class component with a function component using `useImperativeHandle` and React 19 ref-as-prop for structure menu actions

## 2.0.17

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- Updated dependencies [[`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df)]:
  - sanity-plugin-utils@2.0.13

## 2.0.16

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

- Updated dependencies [[`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999), [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999)]:
  - sanity-plugin-utils@2.0.12

## 2.0.15

### Patch Changes

- Updated dependencies [[`edb64e9`](https://github.com/sanity-io/plugins/commit/edb64e9d45d1c595ea8b9fdabd789c0bc58e9c48)]:
  - sanity-plugin-utils@2.0.11

## 2.0.14

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

- Updated dependencies [[`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616)]:
  - sanity-plugin-utils@2.0.10

## 2.0.13

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

- Updated dependencies [[`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae)]:
  - sanity-plugin-utils@2.0.9

## 2.0.12

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

- Updated dependencies [[`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95)]:
  - sanity-plugin-utils@2.0.8

## 2.0.11

### Patch Changes

- [#1555](https://github.com/sanity-io/plugins/pull/1555) [`5ade159`](https://github.com/sanity-io/plugins/commit/5ade159d97951a87867d225b72d6008cdc5e7fd6) Thanks [@stipsan](https://github.com/stipsan)! - Compatibility with `sanity` 6.4.0 typings (no functional changes)

## 2.0.10

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- Updated dependencies [[`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166)]:
  - sanity-plugin-utils@2.0.7

## 2.0.9

### Patch Changes

- [#1513](https://github.com/sanity-io/plugins/pull/1513) [`ace3d6c`](https://github.com/sanity-io/plugins/commit/ace3d6c7cce18783c1c34ee67e1f0b0d8490687a) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix create intent handling so orderable list items only accept create intents for their own document type

## 2.0.8

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

- Updated dependencies [[`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66)]:
  - sanity-plugin-utils@2.0.6

## 2.0.7

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 2.0.6

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

- Updated dependencies [[`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a)]:
  - sanity-plugin-utils@2.0.5

## 2.0.5

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

- Updated dependencies [[`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880)]:
  - sanity-plugin-utils@2.0.4

## 2.0.4

### Patch Changes

- [#1317](https://github.com/sanity-io/plugins/pull/1317) [`d25a910`](https://github.com/sanity-io/plugins/commit/d25a910f446e3585375cf02d83c97e4fcec609e5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency lexorank to ^1.0.5

## 2.0.3

### Patch Changes

- [`7a37fd1`](https://github.com/sanity-io/plugins/commit/7a37fd1653681de5f892de2dea29b83e9b119ff1) Thanks [@stipsan](https://github.com/stipsan)! - use `workspace:^` for prod deps

- Updated dependencies [[`7c1a95c`](https://github.com/sanity-io/plugins/commit/7c1a95c2213555c50bca2fde2af3590abc57c444)]:
  - sanity-plugin-utils@2.0.3

## 2.0.2

### Patch Changes

- [#995](https://github.com/sanity-io/plugins/pull/995) [`657ce09`](https://github.com/sanity-io/plugins/commit/657ce09ba7d6453b771fd60668a409b9a5c0f2fd) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

- Updated dependencies [[`c66b926`](https://github.com/sanity-io/plugins/commit/c66b9269394b2ec45c320580a39069e6fd39dd4d)]:
  - sanity-plugin-utils@2.0.2

## 2.0.1

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

- Updated dependencies [[`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c)]:
  - sanity-plugin-utils@2.0.1

## 2.0.0

### Major Changes

- [#908](https://github.com/sanity-io/plugins/pull/908) [`96796ed`](https://github.com/sanity-io/plugins/commit/96796ed94ebf9a9d3270464100f4b97dcc9007dc) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Migrate to sanity-io/plugins monorepo

  **Breaking Changes:**

  - React 19.2+ required
  - Sanity Studio v5+ required
  - ESM-only (CommonJS removed)
  - Node.js 20.19+ required
  - styled-components ^6.1 required as peer dependency
  - Removed `@sanity/incompatible-plugin` dependency
  - Enabled React Compiler

### Patch Changes

- [#920](https://github.com/sanity-io/plugins/pull/920) [`c8c392a`](https://github.com/sanity-io/plugins/commit/c8c392a0ea5185d3f92fa5c2f4b4f3c0edd0df60) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency sanity-plugin-utils to ^1.8.0

- Updated dependencies [[`cd2bc3c`](https://github.com/sanity-io/plugins/commit/cd2bc3c3e39c3cb357dd456bc205d1d6d57f441a)]:
  - sanity-plugin-utils@2.0.0

## [1.5.1](https://github.com/sanity-io/orderable-document-list/compare/v1.5.0...v1.5.1) (2026-02-25)

### Bug Fixes

- use sync visibility for reorder transaction ([#129](https://github.com/sanity-io/orderable-document-list/issues/129)) ([790ea4f](https://github.com/sanity-io/orderable-document-list/commit/790ea4f31962b36fc2fa768b3a2cb3fda75e3b4e))

## [1.5.0](https://github.com/sanity-io/orderable-document-list/compare/v1.4.2...v1.5.0) (2026-01-26)

### Features

- export OrderableDocumentList component ([#92](https://github.com/sanity-io/orderable-document-list/issues/92)) ([db58527](https://github.com/sanity-io/orderable-document-list/commit/db585271a88288cbd1359083aed040c30fa2e93d))

### Bug Fixes

- guard against invalid orderRank data to prevent studio crashes ([#126](https://github.com/sanity-io/orderable-document-list/issues/126)) ([10b56bc](https://github.com/sanity-io/orderable-document-list/commit/10b56bc90eeee50f56cc0edf0d5b94c5482b06bf)), closes [#89](https://github.com/sanity-io/orderable-document-list/issues/89)

## [1.4.2](https://github.com/sanity-io/orderable-document-list/compare/v1.4.1...v1.4.2) (2025-12-29)

### Bug Fixes

- **deps:** allow studio v5 in peer deps ranges ([#124](https://github.com/sanity-io/orderable-document-list/issues/124)) ([41cb565](https://github.com/sanity-io/orderable-document-list/commit/41cb565a35670db75ab14b01543e974d148c005c))

## [1.4.1](https://github.com/sanity-io/orderable-document-list/compare/v1.4.0...v1.4.1) (2025-12-12)

### Bug Fixes

- prevent status indicators from being squished by long titles ([#122](https://github.com/sanity-io/orderable-document-list/issues/122)) ([86adf8b](https://github.com/sanity-io/orderable-document-list/commit/86adf8bcc09228352289ec0c3730ef3719859f19))

## [1.4.0](https://github.com/sanity-io/orderable-document-list/compare/v1.3.5...v1.4.0) (2025-07-23)

### Features

- add support for versions ([#120](https://github.com/sanity-io/orderable-document-list/issues/120)) ([a865bdb](https://github.com/sanity-io/orderable-document-list/commit/a865bdbaab485af96c49af0a7fe451ba1c9e8615))

## [1.3.5](https://github.com/sanity-io/orderable-document-list/compare/v1.3.4...v1.3.5) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges + update main.yml ([#119](https://github.com/sanity-io/orderable-document-list/issues/119)) ([336155d](https://github.com/sanity-io/orderable-document-list/commit/336155d17585097d9900fe7bd46e22c35895ee0d))

## [1.3.4](https://github.com/sanity-io/orderable-document-list/compare/v1.3.3...v1.3.4) (2025-04-04)

### Bug Fixes

- filter query result down to id's ([#114](https://github.com/sanity-io/orderable-document-list/issues/114)) ([5b381dc](https://github.com/sanity-io/orderable-document-list/commit/5b381dced012f57a9d9c191d290ee7f122e3dc02))

## [1.3.3](https://github.com/sanity-io/orderable-document-list/compare/v1.3.2...v1.3.3) (2025-04-03)

### Bug Fixes

- respect filter when resetting document order ([#112](https://github.com/sanity-io/orderable-document-list/issues/112)) ([98b75e0](https://github.com/sanity-io/orderable-document-list/commit/98b75e062a2368a4eac3f9bf572c910a938bc2fa))

## [1.3.2](https://github.com/sanity-io/orderable-document-list/compare/v1.3.1...v1.3.2) (2025-03-27)

### Bug Fixes

- return type on order rank field ([#111](https://github.com/sanity-io/orderable-document-list/issues/111)) ([cfa3f38](https://github.com/sanity-io/orderable-document-list/commit/cfa3f38a3301fcdc828ec228c11422fc6198f1f9))

## [1.3.1](https://github.com/sanity-io/orderable-document-list/compare/v1.3.0...v1.3.1) (2025-03-27)

### Bug Fixes

- only require 'type' ([#110](https://github.com/sanity-io/orderable-document-list/issues/110)) ([adac46a](https://github.com/sanity-io/orderable-document-list/commit/adac46ab2fed4012a70d90fc4a736d8d8206a835))

## [1.3.0](https://github.com/sanity-io/orderable-document-list/compare/v1.2.3...v1.3.0) (2025-03-27)

### Features

- allow passing in any string config options ([#108](https://github.com/sanity-io/orderable-document-list/issues/108)) ([4a1b98c](https://github.com/sanity-io/orderable-document-list/commit/4a1b98cd1330e1226d2d95c4c48b6b9271047cb0))

## [1.2.3](https://github.com/sanity-io/orderable-document-list/compare/v1.2.2...v1.2.3) (2025-02-10)

### Bug Fixes

- full react 19 support ([7546b8e](https://github.com/sanity-io/orderable-document-list/commit/7546b8ec10453a4464f609d4f0c7c8689aa14e5e))
- partial support for react 19, bump deps, tag requests, use async visibility ([#103](https://github.com/sanity-io/orderable-document-list/issues/103)) ([25ab0c2](https://github.com/sanity-io/orderable-document-list/commit/25ab0c24c651273250fb08519094bd497b559094))

## [1.2.2](https://github.com/sanity-io/orderable-document-list/compare/v1.2.1...v1.2.2) (2024-09-15)

### Bug Fixes

- better intent handling ([#99](https://github.com/sanity-io/orderable-document-list/issues/99)) ([2c73e39](https://github.com/sanity-io/orderable-document-list/commit/2c73e391f69029877d0dd45c9fa408f15ba371fa))

## [1.2.1](https://github.com/sanity-io/orderable-document-list/compare/v1.2.0...v1.2.1) (2024-01-31)

### Bug Fixes

- update desk to structure ([#83](https://github.com/sanity-io/orderable-document-list/issues/83)) ([86a9859](https://github.com/sanity-io/orderable-document-list/commit/86a98595bc7c064380da5ddad089b0b50c3d10fc))

## [1.2.0](https://github.com/sanity-io/orderable-document-list/compare/v1.1.1...v1.2.0) (2024-01-23)

### Features

- add option to add new documents to top ([#80](https://github.com/sanity-io/orderable-document-list/issues/80)) ([490a87c](https://github.com/sanity-io/orderable-document-list/commit/490a87ca9fb66bf839542fa23b94837836d26076))

## [1.1.1](https://github.com/sanity-io/orderable-document-list/compare/v1.1.0...v1.1.1) (2024-01-22)

### Bug Fixes

- sanity ui and styled components versions ([#79](https://github.com/sanity-io/orderable-document-list/issues/79)) ([3697cf1](https://github.com/sanity-io/orderable-document-list/commit/3697cf124194f6b8918f8edc5a73eb95993995d2))

## [1.1.0](https://github.com/sanity-io/orderable-document-list/compare/v1.0.4...v1.1.0) (2023-07-13)

### Features

- handle drafts and published docs - fixes various issues ([#64](https://github.com/sanity-io/orderable-document-list/issues/64)) ([2bf54a6](https://github.com/sanity-io/orderable-document-list/commit/2bf54a68c527ac9735a7548f0d3fde146294d3b6)), closes [#60](https://github.com/sanity-io/orderable-document-list/issues/60) [#59](https://github.com/sanity-io/orderable-document-list/issues/59) [#63](https://github.com/sanity-io/orderable-document-list/issues/63) [#37](https://github.com/sanity-io/orderable-document-list/issues/37)

## [1.0.4](https://github.com/sanity-io/orderable-document-list/compare/v1.0.3...v1.0.4) (2023-03-22)

### Bug Fixes

- ui, label text and ordering type ([d3defa3](https://github.com/sanity-io/orderable-document-list/commit/d3defa36cad4d8ea7fa9797dd7cb7df918ae306d))
- update to lexorank types ([ec3b22c](https://github.com/sanity-io/orderable-document-list/commit/ec3b22c15ac4a5d0d3873753dc34bca0f21c6f81))

## [1.0.3](https://github.com/sanity-io/orderable-document-list/compare/v1.0.2...v1.0.3) (2023-03-01)

### Bug Fixes

- replaced react-beautiful-dnd ([#56](https://github.com/sanity-io/orderable-document-list/issues/56)) ([4558023](https://github.com/sanity-io/orderable-document-list/commit/4558023da24aa342afe68876f0f8dde7aee1436c)), closes [#44](https://github.com/sanity-io/orderable-document-list/issues/44)

## [1.0.2](https://github.com/sanity-io/orderable-document-list/compare/v1.0.1...v1.0.2) (2022-12-05)

### Bug Fixes

- **docs:** readme update ([437be5f](https://github.com/sanity-io/orderable-document-list/commit/437be5fd9a876142fd9c17c25d5d919ba2639ff6))

## [1.0.1](https://github.com/sanity-io/orderable-document-list/compare/v1.0.0...v1.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity 3.0.0-rc.3 ([69ebfb9](https://github.com/sanity-io/orderable-document-list/commit/69ebfb9ccd2ac9081d82fd039ac50acb231bbcff))

## 1.0.0 (2022-11-17)

### ⚠ BREAKING CHANGES

- this version does not work with Sanity Studio v2
- orderRankField no longer takes context param

### Features

- initial Sanity Studio v3 release ([04071be](https://github.com/sanity-io/orderable-document-list/commit/04071bef1cb8e096a7f3e7c8e650ecf42a1de19a))
- initial v3 version ([fe13404](https://github.com/sanity-io/orderable-document-list/commit/fe134049faf77e7c89f651b82f2ed6b12d838c9b))

### Bug Fixes

- add `type` to the dependency list of data loading hook ([920aa58](https://github.com/sanity-io/orderable-document-list/commit/920aa58d945f8f3d76e68356b5025596e024a0d6))
- compiled for sanity 3.0.0-rc.0 ([3c5244d](https://github.com/sanity-io/orderable-document-list/commit/3c5244df0b57568f7c57f4e47d69bed20d97bb4f))
- correct parameter ordering to getClient ([adbbf73](https://github.com/sanity-io/orderable-document-list/commit/adbbf737b6212496006004e9d51e9e391b9ca582))
- **deps:** dev-preview.21 ([da62d09](https://github.com/sanity-io/orderable-document-list/commit/da62d09fc975a81c23e52ccba453d7b69a6d1670))
- **deps:** dev-preview.22 ([4b860ff](https://github.com/sanity-io/orderable-document-list/commit/4b860ffab1c54a1050e9aa32228fcfc3aadb36ae))
- **deps:** pkg-utils & @sanity/plugin-kit ([ff4823c](https://github.com/sanity-io/orderable-document-list/commit/ff4823c9948b2e8237f04d86f36e3a76b53e1369))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([b837da3](https://github.com/sanity-io/orderable-document-list/commit/b837da383904e266751da3ede644ecff09bfd7b4))
- **docs:** use defineConfig in examples ([c5e62ed](https://github.com/sanity-io/orderable-document-list/commit/c5e62edc07e1221793aaaa023ca94f2d52e31a05))
- orderRankField no longer takes context param ([1a6df5f](https://github.com/sanity-io/orderable-document-list/commit/1a6df5f40f5b25f43d35057152f332ec9784ce2d))

## [1.0.0-v3-studio.8](https://github.com/sanity-io/orderable-document-list/compare/v1.0.0-v3-studio.7...v1.0.0-v3-studio.8) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([ff4823c](https://github.com/sanity-io/orderable-document-list/commit/ff4823c9948b2e8237f04d86f36e3a76b53e1369))

## [1.0.0-v3-studio.7](https://github.com/sanity-io/orderable-document-list/compare/v1.0.0-v3-studio.6...v1.0.0-v3-studio.7) (2022-11-02)

### Bug Fixes

- **docs:** use defineConfig in examples ([c5e62ed](https://github.com/sanity-io/orderable-document-list/commit/c5e62edc07e1221793aaaa023ca94f2d52e31a05))

## [1.0.0-v3-studio.6](https://github.com/sanity-io/orderable-document-list/compare/v1.0.0-v3-studio.5...v1.0.0-v3-studio.6) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([3c5244d](https://github.com/sanity-io/orderable-document-list/commit/3c5244df0b57568f7c57f4e47d69bed20d97bb4f))

## [1.0.0-v3-studio.5](https://github.com/sanity-io/sanity-plugin-orderable-document-list/compare/v1.0.0-v3-studio.4...v1.0.0-v3-studio.5) (2022-10-27)

### Bug Fixes

- **deps:** dev-preview.22 ([4b860ff](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/4b860ffab1c54a1050e9aa32228fcfc3aadb36ae))

## [1.0.0-v3-studio.4](https://github.com/sanity-io/sanity-plugin-orderable-document-list/compare/v1.0.0-v3-studio.3...v1.0.0-v3-studio.4) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([da62d09](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/da62d09fc975a81c23e52ccba453d7b69a6d1670))

## [1.0.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-orderable-document-list/compare/v1.0.0-v3-studio.2...v1.0.0-v3-studio.3) (2022-09-15)

### Bug Fixes

- correct parameter ordering to getClient ([adbbf73](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/adbbf737b6212496006004e9d51e9e391b9ca582))

## [1.0.0-v3-studio.2](https://github.com/sanity-io/sanity-plugin-orderable-document-list/compare/v1.0.0-v3-studio.1...v1.0.0-v3-studio.2) (2022-09-15)

### ⚠ BREAKING CHANGES

- orderRankField no longer takes context param

### Bug Fixes

- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([b837da3](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/b837da383904e266751da3ede644ecff09bfd7b4))
- orderRankField no longer takes context param ([1a6df5f](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/1a6df5f40f5b25f43d35057152f332ec9784ce2d))

## 1.0.0-v3-studio.1 (2022-08-19)

### Features

- initial v3 version ([fe13404](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/fe134049faf77e7c89f651b82f2ed6b12d838c9b))

### Bug Fixes

- add `type` to the dependency list of data loading hook ([920aa58](https://github.com/sanity-io/sanity-plugin-orderable-document-list/commit/920aa58d945f8f3d76e68356b5025596e024a0d6))
