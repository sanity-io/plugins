# @sanity/hierarchical-document-list

## 5.0.4

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 5.0.3

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 5.0.2

### Patch Changes

- [#2553](https://github.com/sanity-io/plugins/pull/2553) [`35c3255`](https://github.com/sanity-io/plugins/commit/35c3255d41b7b1e030856964139ab4a56d7cdd00) Thanks [@stipsan](https://github.com/stipsan)! - Accept Studio v7's `@sanity/mutator` and `@sanity/util` alongside v6 (`^6.28.0 || ^7.0.0`), so a v7 Studio no longer installs v6 copies of them for the plugin

## 5.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 5.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 4.0.13

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The hierarchy tree view and the tree input now load on demand with their own loading states, so the Studio internals they use are no longer loaded with the structure and schema config.

## 4.0.12

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 4.0.11

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 4.0.10

### Patch Changes

- [#2253](https://github.com/sanity-io/plugins/pull/2253) [`0dc934d`](https://github.com/sanity-io/plugins/commit/0dc934dc87f00f0b0d5f80685a629ca15cdb9b72) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update `@nosferatu500/react-sortable-tree` to 7.1.0

## 4.0.9

### Patch Changes

- [#2246](https://github.com/sanity-io/plugins/pull/2246) [`ce73088`](https://github.com/sanity-io/plugins/commit/ce7308820dec81bfd83632543fc7fab469df0fca) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Dragging an item up or down within the same level moves it again. Previously the drop was rejected and the item snapped back to where it was.

- [#2097](https://github.com/sanity-io/plugins/pull/2097) [`3ced124`](https://github.com/sanity-io/plugins/commit/3ced124840ddfcc2ff577934973f47125176975c) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Opening or leaving a hierarchy with many documents no longer freezes the Studio. Drag-indicator styles are injected once for the tree instead of once per row.

- [#2242](https://github.com/sanity-io/plugins/pull/2242) [`59a6310`](https://github.com/sanity-io/plugins/commit/59a63106674c5941aa0ab17538e1918351875ba0) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Tree rows no longer re-render whenever the surrounding form or structure pane re-renders. The tree's add, duplicate, remove and move actions now keep the same identity between renders.

## 4.0.8

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 4.0.7

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 4.0.6

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 4.0.5

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 4.0.4

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 4.0.3

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 4.0.2

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @nosferatu500/react-sortable-tree to ^5.1.0, @sanity/mutator to ^6.9.1, @sanity/util to ^6.9.1, and @sanity/ui to ^4.0.1

## 4.0.1

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 4.0.0

### Major Changes

- [#1224](https://github.com/sanity-io/plugins/pull/1224) [`99603ce`](https://github.com/sanity-io/plugins/commit/99603ce771051179c07b584439ecd92e2396994b) Thanks [@stipsan](https://github.com/stipsan)! - Add `createStructureHierarchy` and deprecate `createDeskHierarchy`. Now that Studio's `sanity/desk` has been replaced by `sanity/structure`, the structure-builder helper is renamed to `createStructureHierarchy`. `createDeskHierarchy` continues to work as a deprecated alias and will be removed in a future major version.

  Require Node.js 24.11 or later, to match the `engines.node` constraint of the `@nosferatu500/react-sortable-tree@5` runtime dependency (previously the package advertised a wider range that could fail engine-strict installs and mislead users).

  This release also fixes several bugs and documentation issues:

  - The structure helper now rejects any non-string or empty `documentId` immediately, instead of only erroring on values that are both non-string and falsy.
  - `creatableTypes` is now correctly validated as a subset of `referenceTo` (the previous `indexOf` check inside `some()` could discard a valid subset or accept invalid types).
  - Warning messages now render across multiple lines again by splitting on both real and escaped newlines, and the "not live editable" warning no longer has a misspelled function name or stray whitespace.
  - Updated the README usage example to `structureTool`/`createStructureHierarchy`, restored the plugin screenshot, dropped the outdated Studio compatibility note, and removed the duplicate License section.

## 3.0.12

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 3.0.11

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 3.0.10

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 3.0.9

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 3.0.8

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 3.0.7

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 3.0.6

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 3.0.5

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 3.0.4

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 3.0.3

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 3.0.2

### Patch Changes

- [#1363](https://github.com/sanity-io/plugins/pull/1363) [`f9acf7c`](https://github.com/sanity-io/plugins/commit/f9acf7c0599e63feb30509f7d42ff941a01e2d35) Thanks [@stipsan](https://github.com/stipsan)! - Replace `React.forwardRef` with the React 19 ref-as-prop pattern (internal refactor, no API change)

## 3.0.1

### Patch Changes

- [#1206](https://github.com/sanity-io/plugins/pull/1206) [`989b4f4`](https://github.com/sanity-io/plugins/commit/989b4f49ea29954cc5a2bb072c79f1b44eec25d3) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update sanity monorepo

## 3.0.0

### Major Changes

- [#985](https://github.com/sanity-io/plugins/pull/985) [`dae1385`](https://github.com/sanity-io/plugins/commit/dae13853914458025c244f703ac29bf714b5b2d5) Thanks [@hdoro](https://github.com/hdoro), [@snorrees](https://github.com/snorrees), [@stipsan](https://github.com/stipsan), [@mariuslundgard](https://github.com/mariuslundgard), [@pedrobonamin](https://github.com/pedrobonamin), [@RitaDias](https://github.com/RitaDias), [@tine-krueger](https://github.com/tine-krueger), [@apokaliptis](https://github.com/apokaliptis)! - Port @sanity/hierarchical-document-list to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **react-dnd 16 compatibility fixed**: `@nosferatu500/react-sortable-tree` is upgraded to v5 and declared as a regular dependency instead of being bundled, fixing the Studio crash caused by importing the removed `DragSource`/`DropTarget` APIs from react-dnd 16
  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18.3 || ^19)
  - **react-is peer dependency removed**: `react-is` is no longer required as a peer dependency
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=14)

## [2.1.3](https://github.com/sanity-io/hierarchical-document-list/compare/v2.1.2...v2.1.3) (2025-12-18)

### Bug Fixes

- **deps:** make peer dependencies include sanity 5.x ([#35](https://github.com/sanity-io/hierarchical-document-list/issues/35)) ([d8e3192](https://github.com/sanity-io/hierarchical-document-list/commit/d8e3192adfb6971c9c279d7b3d337c9b6cd933d7))

## [2.1.2](https://github.com/sanity-io/hierarchical-document-list/compare/v2.1.1...v2.1.2) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 peer dep ranges ([5952cab](https://github.com/sanity-io/hierarchical-document-list/commit/5952cab90e46584df92bf1af4adb2720010e1c8a))

## [2.1.1](https://github.com/sanity-io/hierarchical-document-list/compare/v2.1.0...v2.1.1) (2025-03-07)

### Bug Fixes

- **deps:** inline `@nosferatu500/react-sortable-tree` ([78b804a](https://github.com/sanity-io/hierarchical-document-list/commit/78b804a2a79bef520e8d3f552c7a552acb1666a5))

## [2.1.0](https://github.com/sanity-io/hierarchical-document-list/compare/v2.0.1...v2.1.0) (2025-03-07)

### Features

- add react 19 to peer deps ([fb26e2c](https://github.com/sanity-io/hierarchical-document-list/commit/fb26e2ca69be4b0f098520204748f8572a413162))

### Bug Fixes

- correctly calculate tree height ([3b06256](https://github.com/sanity-io/hierarchical-document-list/commit/3b06256392e866b5fcc39b70b5910990321d10d8))

## [2.0.1](https://github.com/sanity-io/hierarchical-document-list/compare/v2.0.0...v2.0.1) (2025-03-07)

### Bug Fixes

- upgrade `@sanity/ui` ([8df02c0](https://github.com/sanity-io/hierarchical-document-list/commit/8df02c05cf9a69254268b307d4a0cc294c3f0a56))

## [2.0.0](https://github.com/sanity-io/hierarchical-document-list/compare/v1.1.0...v2.0.0) (2023-12-04)

### ⚠ BREAKING CHANGES

- migrate to v3 (#15)

### Features

- migrate to v3 ([#15](https://github.com/sanity-io/hierarchical-document-list/issues/15)) ([7e2abb7](https://github.com/sanity-io/hierarchical-document-list/commit/7e2abb7c3eee9c532976ce6e17ce7255b47227fe))

### Bug Fixes

- validates that S and context props are passed as config to createDeskHierarchy ([d781809](https://github.com/sanity-io/hierarchical-document-list/commit/d781809e3e970968254b621078658538188b08ae))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [1.1.0](https://github.com/sanity-io/hierarchical-document-list/compare/v1.0.0...v1.1.0) (2022-03-18)

### Features

- types are now correctly bundled ([50ecd09](https://github.com/sanity-io/hierarchical-document-list/commit/50ecd0974af5bf09f17ee2e73d64e8db74701e42))

### Bug Fixes

- multiple createDeskHierarchy in a studio now works correctly ([7283c4c](https://github.com/sanity-io/hierarchical-document-list/commit/7283c4c56dad3a845eff93ae112c9b43238cf612))
