# sanity-plugin-cloudinary

## 3.0.5

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update dependency `@cloudinary/url-gen` to `^1.22.1`

## 3.0.4

### Patch Changes

- Updated dependencies [[`919c9eb`](https://github.com/sanity-io/plugins/commit/919c9ebc31115fdfa20a9fa6f71b26711e038b8d)]:
  - @sanity/studio-secrets@5.1.0

## 3.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows
- Updated dependencies [[`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739)]:
  - @sanity/studio-secrets@5.0.3

## 3.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package
- Updated dependencies [[`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a)]:
  - @sanity/studio-secrets@5.0.2

## 3.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.
- Updated dependencies [[`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e), [`b7b715f`](https://github.com/sanity-io/plugins/commit/b7b715fb9fd40370f0bf468e138659267d9f28d5)]:
  - @sanity/studio-secrets@5.0.1

## 3.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

### Patch Changes

- Updated dependencies [[`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6)]:
  - @sanity/studio-secrets@5.0.0

## 2.2.2

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The Cloudinary asset diff now loads on demand with its own loading state, so the Studio diff internals it uses are no longer loaded with the schema. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.

## 2.2.1

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14
- Updated dependencies [[`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e)]:
  - @sanity/studio-secrets@4.0.26

## 2.2.0

### Minor Changes

- [#2326](https://github.com/sanity-io/plugins/pull/2326) [`30dd019`](https://github.com/sanity-io/plugins/commit/30dd019b97fcbd8bd8f949af7ebcc58c2e7d6342) Thanks [@JaiiR320](https://github.com/JaiiR320)! - Add an opt-in `videoPreview` option to `cloudinarySchemaPlugin` and `cloudinaryReferencePlugin` to cut the bandwidth of video previews in the Studio. `transformation` plays a transformed copy (for example `'q_auto,w_640'`) instead of the original and falls back to the original if Cloudinary rejects it, `preload: 'none'` loads nothing until the editor presses play, and `poster: true` shows a still of the first frame. Nothing changes unless you set these options.

## 2.1.10

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5
- Updated dependencies [[`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543)]:
  - @sanity/studio-secrets@4.0.25

## 2.1.9

### Patch Changes

- Updated dependencies [[`19e2fca`](https://github.com/sanity-io/plugins/commit/19e2fca5f1fb6e5d42cdc5c40c6109b2b688f659)]:
  - @sanity/studio-secrets@4.0.24

## 2.1.8

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5
- Updated dependencies [[`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3)]:
  - @sanity/studio-secrets@4.0.23

## 2.1.7

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4
- Updated dependencies [[`9a107b5`](https://github.com/sanity-io/plugins/commit/9a107b5085be23d0d0fd6531fe2dac16108f6f22), [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30)]:
  - @sanity/studio-secrets@4.0.22

## 2.1.6

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2134](https://github.com/sanity-io/plugins/pull/2134) [`d3ceaaa`](https://github.com/sanity-io/plugins/commit/d3ceaaad3f943a886dc412138eaa73e07cc98182) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^6.0.2
- Updated dependencies [[`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59)]:
  - @sanity/studio-secrets@4.0.21

## 2.1.5

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses
- Updated dependencies [[`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420)]:
  - @sanity/studio-secrets@4.0.20

## 2.1.4

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

- Updated dependencies [[`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89)]:
  - @sanity/studio-secrets@4.0.19

## 2.1.3

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

- Updated dependencies [[`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43)]:
  - @sanity/studio-secrets@4.0.18

## 2.1.2

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update nanoid to ^6.0.1 and @sanity/ui to ^4.0.1

- Updated dependencies [[`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e)]:
  - @sanity/studio-secrets@4.0.17

## 2.1.1

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

- Updated dependencies [[`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8)]:
  - @sanity/studio-secrets@4.0.16

## 2.1.0

### Minor Changes

- [#1233](https://github.com/sanity-io/plugins/pull/1233) [`36f3fe2`](https://github.com/sanity-io/plugins/commit/36f3fe2058bb4a1b28bc653b3218d08ed5f96863) Thanks [@ChrisLaRocque](https://github.com/ChrisLaRocque)! - Add performant preview images

  Asset previews and diffs now build an optimized, scaled-down preview URL with `@cloudinary/url-gen` (a 400px-wide transformation) when a cloud name is configured, instead of loading the full-size original. This keeps the Studio fast when previewing large Cloudinary assets, and falls back to the stored asset URL when no cloud name is available.

- [#1227](https://github.com/sanity-io/plugins/pull/1227) [`3b02635`](https://github.com/sanity-io/plugins/commit/3b02635d965b7e445ecb63a4a4debfcdde625b68) Thanks [@pgurley](https://github.com/pgurley), [@atlvis](https://github.com/atlvis)! - Add `cloudinaryReferencePlugin` for storing Cloudinary assets as reusable document references

  - New `cloudinaryReferencePlugin` registers the schema types needed to reference Cloudinary assets as documents
  - New `cloudinaryAssetDocument` type stores a Cloudinary asset as a standalone document
  - New `cloudinaryAssetReference` type references those asset documents, with a custom input for selecting and managing assets through the Cloudinary Media Library
  - `openMediaSelector` now supports a `showHandler` callback and a `folder` option, so the select button can show a loading state and scope the library to a folder
  - Fixed the internal name of `cloudinaryAssetSourcePlugin` (`cloudinart-asset-source` → `cloudinary-asset-source`)

### Patch Changes

- [#1236](https://github.com/sanity-io/plugins/pull/1236) [`7ec89b6`](https://github.com/sanity-io/plugins/commit/7ec89b60f954155ef1b84d088a6fe1279f33cb7e) Thanks [@stipsan](https://github.com/stipsan)! - - Fix the `cloudinaryAssetSourcePlugin` name, which was mistakenly registered as `cloudinart-asset-source`
  - Wait for the Cloudinary Media Library script to finish loading before opening it, avoiding runtime errors when several inputs mount at once
  - Fix a user-facing typo in the asset source loading message ("Media Libary" → "Media Library")
  - Remove an invalid `src`-less `<track>` element from the video preview
  - Correct the README usage examples (`defineConfg` → `defineConfig`) and drop stale standalone-repo "Develop & test" / "Release new version" instructions
- Updated dependencies [[`c61bb44`](https://github.com/sanity-io/plugins/commit/c61bb4444b326668e03a4d83a9853bec7a638d15)]:
  - @sanity/studio-secrets@4.0.15

## 2.0.16

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- Updated dependencies [[`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df)]:
  - @sanity/studio-secrets@4.0.14

## 2.0.15

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

- Updated dependencies [[`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999)]:
  - @sanity/studio-secrets@4.0.13

## 2.0.14

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

- Updated dependencies [[`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616)]:
  - @sanity/studio-secrets@4.0.12

## 2.0.13

### Patch Changes

- [#1577](https://github.com/sanity-io/plugins/pull/1577) [`1c5abb6`](https://github.com/sanity-io/plugins/commit/1c5abb6e6ab8055743d55f0fc75df957e9fab5d8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to v6

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

- Updated dependencies [[`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae)]:
  - @sanity/studio-secrets@4.0.11

## 2.0.12

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

- Updated dependencies [[`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95)]:
  - @sanity/studio-secrets@4.0.10

## 2.0.11

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- Updated dependencies [[`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166)]:
  - @sanity/studio-secrets@4.0.9

## 2.0.10

### Patch Changes

- Updated dependencies [[`1a6465d`](https://github.com/sanity-io/plugins/commit/1a6465d2548e8fe8b034f58b89a905a6ad74bd3a)]:
  - @sanity/studio-secrets@4.0.8

## 2.0.9

### Patch Changes

- [#1476](https://github.com/sanity-io/plugins/pull/1476) [`b8bc962`](https://github.com/sanity-io/plugins/commit/b8bc96275b26a3d219a55cd22e3d29b27e331e11) Thanks [@stipsan](https://github.com/stipsan)! - Document intentional use of the asset source `title` property (internal change only)

## 2.0.8

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

- Updated dependencies [[`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66)]:
  - @sanity/studio-secrets@4.0.7

## 2.0.7

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

- Updated dependencies [[`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c)]:
  - @sanity/studio-secrets@4.0.6

## 2.0.6

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 2.0.5

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 2.0.4

### Patch Changes

- [#1432](https://github.com/sanity-io/plugins/pull/1432) [`3575908`](https://github.com/sanity-io/plugins/commit/3575908bed86a22f435d4fb22442af95be9e6e29) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^5.1.16

## 2.0.3

### Patch Changes

- [#1400](https://github.com/sanity-io/plugins/pull/1400) [`169782e`](https://github.com/sanity-io/plugins/commit/169782e2f6fc6b91ab6c7efaae197a65b6a55640) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^5.1.15

## 2.0.2

### Patch Changes

- [#1383](https://github.com/sanity-io/plugins/pull/1383) [`e4231ba`](https://github.com/sanity-io/plugins/commit/e4231bad0ca3ac4e1be0027aeaf55140d07269b8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to v5

## 2.0.1

### Patch Changes

- [#1217](https://github.com/sanity-io/plugins/pull/1217) [`a0493e8`](https://github.com/sanity-io/plugins/commit/a0493e86e91ce93749c0a58d93b0ecab8f4a0468) Thanks [@antonio-lopez](https://github.com/antonio-lopez)! - Fix typos in README asset source example comments

## 2.0.0

### Major Changes

- [#970](https://github.com/sanity-io/plugins/pull/970) [`5d42c4c`](https://github.com/sanity-io/plugins/commit/5d42c4ccdd3f7d8e9ed04b607d3d1cad71625ee2) Thanks [@runeb](https://github.com/runeb), [@snorrees](https://github.com/snorrees), [@stipsan](https://github.com/stipsan), [@SimeonGriggs](https://github.com/SimeonGriggs), [@binoy14](https://github.com/binoy14), [@azaxarov](https://github.com/azaxarov), [@pedrobonamin](https://github.com/pedrobonamin), [@ninaandal](https://github.com/ninaandal), [@jasonb194](https://github.com/jasonb194), [@ankitkandari](https://github.com/ankitkandari)! - Port sanity-plugin-cloudinary to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18.3 || ^19)
  - **react-dom 19.2+ required**: Minimum react-dom version is now 19.2 (previously ^18.3 || ^19)
  - **styled-components 6.1+ required**: Minimum styled-components version is now 6.1 (previously ^6.0)
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=14)

## [1.4.1](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.4.0...v1.4.1) (2025-12-18)

### Bug Fixes

- **deps:** make peer dependencies include sanity 5.x ([#94](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/94)) ([d4a7765](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/d4a77654514ef14ea920b23e6ead9a8e59efc23c))

## [1.4.0](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.3.1...v1.4.0) (2025-09-03)

### Features

- Handle Null Values and Anon Objects for Copy/Paste ([0e8759e](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/0e8759e9eeac634b5e251ee06b7ce690d0e91598))

### Bug Fixes

- update readme ([ac4fd8f](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/ac4fd8f54c9d3d6e0737b6897d49c4142a5028b8))

## [1.3.1](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.3.0...v1.3.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 peer dep ranges ([7586517](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/7586517ee6d5c9e5a736c4dec5d43f2361512377))

## [1.3.0](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.2.0...v1.3.0) (2025-04-16)

### Features

- pdf and raw resource_type preview ([339bc56](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/339bc563f1d51c66b3a6e42fd60bc4d69d95f301))

## [1.2.0](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.5...v1.2.0) (2025-03-07)

### Features

- add react 19 support ([8e01cdd](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/8e01cddba570bb5b67f4e7f6e8b221ce40bc76bd))

## [1.1.5](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.4...v1.1.5) (2024-11-26)

### Bug Fixes

- [#74](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/74) upgrade '@sanity/studio-secrets' and '@sanity/ui' to latest versions ([#78](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/78)) ([c71435a](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/c71435a544bd9d4019544c283c7c874b0b7bb3d1))

## [1.1.4](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.3...v1.1.4) (2024-10-16)

### Bug Fixes

- use 'dialogHeaderTitle' prop ([#77](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/77)) ([b770cb2](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/b770cb2777244f9cb68d02127446093b43ee414e))

## [1.1.3](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.2...v1.1.3) (2024-05-30)

### Bug Fixes

- transform cloudinary metadata to no special characters ([#73](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/73)) ([f75e729](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f75e72973cf4f7e3a0379fb7825dc39282394dc8))

## [1.1.2](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.1...v1.1.2) (2024-02-05)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#25](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/25)) ([3a30053](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/3a30053d5fa999c85aaa95861e4e3213567341ac))
- **deps:** update dependency nanoid to v4 ([#26](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/26)) ([91aaf21](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/91aaf21c77b6fbb0494b353daa985da2a80d4312))
- fixes styled-components dependency causing plugin to crash ([#67](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/67)) ([f4c245b](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f4c245b2135530b5978b38865654b90d2eb82e3d))

## [1.1.1](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.1.0...v1.1.1) (2023-03-08)

### Bug Fixes

- restored "add multiple" support for arrays with cloudinary.assets ([91cf56a](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/91cf56a30e9c02560ee2d86eabe0aba8454aa829))

## [1.1.0](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.2...v1.1.0) (2023-03-01)

### Features

- context is now part of the schema (but not exposed in ui) ([31bf342](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/31bf3421308cbddd0bec523d02262f1ef1ee2b71))

## [1.0.2](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.1...v1.0.2) (2023-02-20)

### Bug Fixes

- fix video player and preview ([98357a2](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/98357a2630d0a33da28edc842118ab4aed247509))

## [1.0.1](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.0...v1.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity ^3.0.0 (rc.3 compatible) ([0ff26b3](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/0ff26b3a600527668cf95079e18c9d264f7ad3c5))

## 1.0.0 (2022-11-15)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio V2

### Features

- initial sanity V3 release ([43d5f7a](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/43d5f7ac33f2a668aa4ad56594f047f1caebcee8))
- initial v3 version ([8e45096](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/8e45096cc039b3a36269ce193c18027f7b45cd0e))

### Bug Fixes

- callbacks in CloudinaryAssetSource should no longer be stale ([40e671e](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/40e671e6beb3ab98cf7622c1eeaf722d092eea2c))
- compiled for sanity 3.0.0-rc.0 ([45fcfc6](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/45fcfc675836e732caca58b9c03c29c5cba447f7))
- create array if not already existing, before adding items. Fixes [#1](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/1) ([93c0874](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/93c08747a356e094bdd75ab15b22877a0bbdfecc))
- **deps:** @sanity/secrets -> @sanity/studio-secrets ([3f4b105](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/3f4b105ae18d1e4741309e4740c3fc2e3e26646e))
- **deps:** pkg-utils & @sanity/plugin-kit ([9671271](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/96712711d406fe5a245cee572e2b499e40c6ac17))
- make sure we keep \_key properties ([c5454ec](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/c5454ece76716a8d3745f7472866e40575aab3ff))
- **release:** initial v3 npm version ([f565046](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f5650464194f303f3a5e65276b14e6b7f99560e1))
- remove styling ([f409c59](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f409c59c1177e77dc641562c374121681a49f930))

## [1.0.0-v3-studio.4](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.0-v3-studio.3...v1.0.0-v3-studio.4) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([9671271](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/96712711d406fe5a245cee572e2b499e40c6ac17))

## [1.0.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.0-v3-studio.2...v1.0.0-v3-studio.3) (2022-11-03)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([45fcfc6](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/45fcfc675836e732caca58b9c03c29c5cba447f7))

## [1.0.0-v3-studio.2](https://github.com/sanity-io/sanity-plugin-cloudinary/compare/v1.0.0-v3-studio.1...v1.0.0-v3-studio.2) (2022-10-31)

### Bug Fixes

- **release:** initial v3 npm version ([f565046](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f5650464194f303f3a5e65276b14e6b7f99560e1))

## 1.0.0-v3-studio.1 (2022-10-31)

### Features

- initial v3 version ([8e45096](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/8e45096cc039b3a36269ce193c18027f7b45cd0e))

### Bug Fixes

- callbacks in CloudinaryAssetSource should no longer be stale ([40e671e](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/40e671e6beb3ab98cf7622c1eeaf722d092eea2c))
- create array if not already existing, before adding items. Fixes [#1](https://github.com/sanity-io/sanity-plugin-cloudinary/issues/1) ([93c0874](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/93c08747a356e094bdd75ab15b22877a0bbdfecc))
- **deps:** @sanity/secrets -> @sanity/studio-secrets ([3f4b105](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/3f4b105ae18d1e4741309e4740c3fc2e3e26646e))
- make sure we keep \_key properties ([c5454ec](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/c5454ece76716a8d3745f7472866e40575aab3ff))
- remove styling ([f409c59](https://github.com/sanity-io/sanity-plugin-cloudinary/commit/f409c59c1177e77dc641562c374121681a49f930))
