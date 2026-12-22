# @sanity/embeddings-index-ui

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

## 4.0.25

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The semantic search reference input and the Embeddings tool now load on demand with their own loading states, so the Studio internals they use are no longer loaded with the plugin config.

## 4.0.24

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 4.0.23

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 4.0.22

### Patch Changes

- [#2209](https://github.com/sanity-io/plugins/pull/2209) [`19e2fca`](https://github.com/sanity-io/plugins/commit/19e2fca5f1fb6e5d42cdc5c40c6109b2b688f659) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^7.1.0

## 4.0.21

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 4.0.20

### Patch Changes

- [#2150](https://github.com/sanity-io/plugins/pull/2150) [`9a107b5`](https://github.com/sanity-io/plugins/commit/9a107b5085be23d0d0fd6531fe2dac16108f6f22) Thanks [@stipsan](https://github.com/stipsan)! - Update `react-rx` to v7. Document previews in the embeddings index results now render their loading placeholder on the first paint and subscribe to the preview state once mounted, matching the Studio's own previews. `react-rx` v7 requires React `^19.2` (already required) and declares Node `>=22.12`.

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 4.0.19

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 4.0.18

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 4.0.17

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 4.0.16

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1856](https://github.com/sanity-io/plugins/pull/1856) [`0c770b1`](https://github.com/sanity-io/plugins/commit/0c770b110f816f97b9c766b985d52e97918a82ac) Thanks [@stipsan](https://github.com/stipsan)! - Replace deprecated Sanity UI and React APIs (`space` → `gap`, `FormEvent`). Keep `useProjectHostname: false` for the `embeddings-index-host` override, which has no non-deprecated replacement.

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

## 4.0.15

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 4.0.14

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 4.0.13

### Patch Changes

- [#1792](https://github.com/sanity-io/plugins/pull/1792) [`c61bb44`](https://github.com/sanity-io/plugins/commit/c61bb4444b326668e03a4d83a9853bec7a638d15) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^4.2.5

## 4.0.12

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- [#1707](https://github.com/sanity-io/plugins/pull/1707) [`5eb902e`](https://github.com/sanity-io/plugins/commit/5eb902e0bca64962bd284c7675e9e9704ea372bd) Thanks [@stipsan](https://github.com/stipsan)! - Replace eslint exhaustive-deps suppression with oxlint equivalent for React Compiler

## 4.0.11

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 4.0.10

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 4.0.9

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 4.0.8

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 4.0.7

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 4.0.6

### Patch Changes

- [#1493](https://github.com/sanity-io/plugins/pull/1493) [`1a6465d`](https://github.com/sanity-io/plugins/commit/1a6465d2548e8fe8b034f58b89a905a6ad74bd3a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^4.2.3

## 4.0.5

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 4.0.4

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 4.0.3

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 4.0.2

### Patch Changes

- [#1462](https://github.com/sanity-io/plugins/pull/1462) [`4206774`](https://github.com/sanity-io/plugins/commit/4206774bad11de60e11cd07827f288eee710e797) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @sanity/icons to ^3.8.0

- [#1363](https://github.com/sanity-io/plugins/pull/1363) [`f9acf7c`](https://github.com/sanity-io/plugins/commit/f9acf7c0599e63feb30509f7d42ff941a01e2d35) Thanks [@stipsan](https://github.com/stipsan)! - Replace `React.forwardRef` with the React 19 ref-as-prop pattern (internal refactor, no API change)

## 4.0.1

### Patch Changes

- [#1347](https://github.com/sanity-io/plugins/pull/1347) [`fabdc72`](https://github.com/sanity-io/plugins/commit/fabdc726bb1c9abee0e16252422ebd27a3d8e428) Thanks [@stipsan](https://github.com/stipsan)! - Adopt the shared monorepo TypeScript and lint conventions (shared `@repo/tsconfig`, type-aware linting) and fix the type errors surfaced by the stricter config.

## 4.0.0

### Major Changes

- [#1192](https://github.com/sanity-io/plugins/pull/1192) [`c5988bf`](https://github.com/sanity-io/plugins/commit/c5988bf4509178eb42947dd50d8d8c90f7e41756) Thanks [@snorrees](https://github.com/snorrees)! - Port @sanity/embeddings-index-ui to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18 || ^19)
  - **react-dom 19.2+ required**: `react-dom` is now a required peer dependency
  - **styled-components 6.1+ required**: `styled-components` is now a required peer dependency
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=18)
  - **Dropped Sanity v2 compatibility**: Removed `v2-incompatible.js` and `sanity.json`

## [3.0.1](https://github.com/sanity-io/embeddings-index-ui/compare/v3.0.0...v3.0.1) (2025-12-29)

### Bug Fixes

- update package.json and package-lock.json to support Sanity v5 ([ddff897](https://github.com/sanity-io/embeddings-index-ui/commit/ddff897c78cd32fbe7bbc4fff4538c638fc167b2))

## [3.0.0](https://github.com/sanity-io/embeddings-index-ui/compare/v2.1.1...v3.0.0) (2025-07-31)

### ⚠ BREAKING CHANGES

- **deps:** update dependency @sanity/ui to v3 (#19)

### Bug Fixes

- **deps:** update dependency @sanity/ui to v3 ([#19](https://github.com/sanity-io/embeddings-index-ui/issues/19)) ([a8d62b2](https://github.com/sanity-io/embeddings-index-ui/commit/a8d62b264c1e6d4f82af89dade8decee3c0d68b4))

## [2.1.1](https://github.com/sanity-io/embeddings-index-ui/compare/v2.1.0...v2.1.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges + update main.yml ([#17](https://github.com/sanity-io/embeddings-index-ui/issues/17)) ([02b26f6](https://github.com/sanity-io/embeddings-index-ui/commit/02b26f602e2059926f1cda982aa608d0521ab848))

## [2.1.0](https://github.com/sanity-io/embeddings-index-ui/compare/v2.0.1...v2.1.0) (2025-05-02)

### Features

- adds compatability for sanity 3.80, but also requires sanity 3.80+ ([3e9ea22](https://github.com/sanity-io/embeddings-index-ui/commit/3e9ea227317e865caee0fddd0b577da266319d33))

## [2.0.1](https://github.com/sanity-io/embeddings-index-ui/compare/v2.0.0...v2.0.1) (2024-12-18)

### Bug Fixes

- flag as react 19 compatible ([#15](https://github.com/sanity-io/embeddings-index-ui/issues/15)) ([e0a5895](https://github.com/sanity-io/embeddings-index-ui/commit/e0a5895e1cfac6cbc7a5aeb4fdcfbc11a4dc94de))

## [2.0.0](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.8...v2.0.0) (2024-11-28)

### ⚠ BREAKING CHANGES

- **deps:** Update dependency @sanity/ui to v2 (#10)

### Bug Fixes

- **deps:** Update dependency @sanity/ui to v2 ([#10](https://github.com/sanity-io/embeddings-index-ui/issues/10)) ([4678435](https://github.com/sanity-io/embeddings-index-ui/commit/4678435809d43f6a2d6e239852888ffb8f71be19))

## [1.1.8](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.7...v1.1.8) (2023-10-10)

### Bug Fixes

- next esm build error ([eb4d5f2](https://github.com/sanity-io/embeddings-index-ui/commit/eb4d5f272ecadf4b271d58b89ee34145f789316b))

## [1.1.7](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.6...v1.1.7) (2023-10-09)

### Bug Fixes

- display an error dialog if feature check fails ([ab79710](https://github.com/sanity-io/embeddings-index-ui/commit/ab797104079f05d7ad97a18a70ebba128560f2f2))

## [1.1.6](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.5...v1.1.6) (2023-10-05)

### Bug Fixes

- users with read access, but without project/read grant will no longer get a missing plan feature dialog ([edcfa36](https://github.com/sanity-io/embeddings-index-ui/commit/edcfa36f4a4ccea8f5342f2eeaa10db46bbb6c58))

## [1.1.5](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.4...v1.1.5) (2023-09-15)

### Bug Fixes

- plan typo ([dd01dc7](https://github.com/sanity-io/embeddings-index-ui/commit/dd01dc73b88e5b8716c8196f527b51de2140e8e4))

## [1.1.4](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.3...v1.1.4) (2023-09-15)

### Bug Fixes

- **docs:** remove duplicate quoted notice about OpenAI and Pinecone ([8da14f0](https://github.com/sanity-io/embeddings-index-ui/commit/8da14f061b26310dcec8efa9abfa59561eee37fe))
- reworded team plan required banner ([c1569ce](https://github.com/sanity-io/embeddings-index-ui/commit/c1569ce451d2279f1d711379107ddba3ca2d28aa))

## [1.1.3](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.2...v1.1.3) (2023-09-14)

### Bug Fixes

- **docs:** update UI Readme to make it more consistent with CLI Readme ([#4](https://github.com/sanity-io/embeddings-index-ui/issues/4)) ([176a59f](https://github.com/sanity-io/embeddings-index-ui/commit/176a59faf97be5490ae0a0b1d58d7d96712a285c))

## [1.1.2](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.1...v1.1.2) (2023-09-14)

### Bug Fixes

- **docs:** added note about Sanity using openai and pinecone for this feature ([6c71a64](https://github.com/sanity-io/embeddings-index-ui/commit/6c71a64e6ce0ed2ccbfd77750ce4af4182b04a0a))

## [1.1.1](https://github.com/sanity-io/embeddings-index-ui/compare/v1.1.0...v1.1.1) (2023-09-14)

### Bug Fixes

- navigate to document when selecting it in index tool search ([f7f6d26](https://github.com/sanity-io/embeddings-index-ui/commit/f7f6d26e1a5c3ae2d8a0adfaed2e30c4faf71ba0))

## [1.1.0](https://github.com/sanity-io/embeddings-index-ui/compare/v1.0.3...v1.1.0) (2023-09-14)

### Features

- autocomplete in index tool search ([0b84d80](https://github.com/sanity-io/embeddings-index-ui/commit/0b84d80e63d1cde83856d2443c2731fdd67a7654))
- support for default index configuration ([18da837](https://github.com/sanity-io/embeddings-index-ui/commit/18da837aabcaa9b64233d16167e4aa32d562f09c))

### Bug Fixes

- adder border to index entries to invite interaction ([bd1bc64](https://github.com/sanity-io/embeddings-index-ui/commit/bd1bc64c7ee988bef390ec5e5465f32d5eb4b611))
- show filter before projection in index form ([c403917](https://github.com/sanity-io/embeddings-index-ui/commit/c4039177e6824fcea5c2936df899ea7235813e42))

## [1.0.3](https://github.com/sanity-io/embeddings-index-ui/compare/v1.0.2...v1.0.3) (2023-09-13)

### Bug Fixes

- show notice when project feature is missing ([ff3d6dc](https://github.com/sanity-io/embeddings-index-ui/commit/ff3d6dc79c3944c9a6e938ae6a3059d108d2722b))

## [1.0.2](https://github.com/sanity-io/embeddings-index-ui/compare/v1.0.1...v1.0.2) (2023-09-12)

### Bug Fixes

- custom url host via localstorage ([7ca0a13](https://github.com/sanity-io/embeddings-index-ui/commit/7ca0a132007dab02f1b0c682a6f309f4cf6fe460))

## [1.0.1](https://github.com/sanity-io/embeddings-index-ui/compare/v1.0.0...v1.0.1) (2023-09-04)

### Bug Fixes

- **docs:** typo ([0bf2215](https://github.com/sanity-io/embeddings-index-ui/commit/0bf2215eebf946e60b0af4afeda365d307b64c7e))
- send document when search is empty ([c2cdb43](https://github.com/sanity-io/embeddings-index-ui/commit/c2cdb436b5ae0a08d14bfb16ad2b039f78558134))

## 1.0.0 (2023-09-04)

### Features

- initial version ([8fac48c](https://github.com/sanity-io/embeddings-index-ui/commit/8fac48cba2405430681c43904fc1b11ffa95b761))
