# sanity-plugin-utils

## 3.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 3.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 3.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

- [#2499](https://github.com/sanity-io/plugins/pull/2499) [`b7b715f`](https://github.com/sanity-io/plugins/commit/b7b715fb9fd40370f0bf468e138659267d9f28d5) Thanks [@stipsan](https://github.com/stipsan)! - Derive `clientOptions` in `useImageUrlBuilder` and `useImageUrlBuilderImage` from `Workspace['getClient']` instead of the deprecated `SourceClientOptions` type, keeping compatibility with both Sanity v6 and v7

## 3.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 2.0.26

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - `useOpenInNewPane` reads `RouterContext` from `sanity/_singletons`, the entry that owns it, instead of `sanity/router`.

## 2.0.25

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/image-url to ^2.2.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 2.0.24

### Patch Changes

- [#2330](https://github.com/sanity-io/plugins/pull/2330) [`80a626b`](https://github.com/sanity-io/plugins/commit/80a626bd5d4ad5657d3d2876651d97c1f0e68905) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `@sanity/asset-utils` dependency. `useImageUrlBuilderImage` now types its `source` argument with `SanityImageSource` from `@sanity/image-url`, the type the image URL builder itself accepts.

## 2.0.23

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 2.0.22

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 2.0.21

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 2.0.20

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 2.0.19

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 2.0.18

### Patch Changes

- [#1991](https://github.com/sanity-io/plugins/pull/1991) [`49337b4`](https://github.com/sanity-io/plugins/commit/49337b46a970565cba289c91a21c48f2edbdb077) Thanks [@stipsan](https://github.com/stipsan)! - Replace `react-fast-compare` with `dequal/lite` in `useListeningQuery`. Listener results are plain JSON, so the React-element handling was unused; the swap keeps the same verdicts, is marginally faster on no-op emissions, and drops ~1.9 KB of minified JS.

## 2.0.17

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 2.0.16

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 2.0.15

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 2.0.14

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 2.0.13

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 2.0.12

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 2.0.11

### Patch Changes

- [#1661](https://github.com/sanity-io/plugins/pull/1661) [`edb64e9`](https://github.com/sanity-io/plugins/commit/edb64e9d45d1c595ea8b9fdabd789c0bc58e9c48) Thanks [@stipsan](https://github.com/stipsan)! - Re-enable npm provenance

## 2.0.10

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 2.0.9

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 2.0.8

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 2.0.7

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 2.0.6

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 2.0.5

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 2.0.4

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 2.0.3

### Patch Changes

- [`7c1a95c`](https://github.com/sanity-io/plugins/commit/7c1a95c2213555c50bca2fde2af3590abc57c444) Thanks [@stipsan](https://github.com/stipsan)! - Make `rxjs` a regular dependency

## 2.0.2

### Patch Changes

- [#996](https://github.com/sanity-io/plugins/pull/996) [`c66b926`](https://github.com/sanity-io/plugins/commit/c66b9269394b2ec45c320580a39069e6fd39dd4d) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/image-url to ^2.1.1

## 2.0.1

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 2.0.0

### Major Changes

- [#928](https://github.com/sanity-io/plugins/pull/928) [`cd2bc3c`](https://github.com/sanity-io/plugins/commit/cd2bc3c3e39c3cb357dd456bc205d1d6d57f441a) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Migrate sanity-plugin-utils to the Sanity plugins monorepo
- React Compiler enabled: The plugin is now optimized with React Compiler targeting React 19
- ESM-only: CommonJS support has been removed. The package now ships only ESM
- React 19.2+ required: Minimum React version is now 19.2
- Sanity Studio v5+ required: Minimum Sanity version is now v5
- Node.js 20.19+ required: Minimum Node.js version is now 20.19
- styled-components 6.1+ required: Peer dependency on styled-components ^6.1

## [1.8.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.7.1...v1.8.0) (2025-12-18)

### Features

- push release ([75464f0](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/75464f0f1ea83640c07ee6cccc30a54b109bfe7e))

## [1.7.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.7.0...v1.7.1) (2025-12-18)

### Bug Fixes

- `rm -rf node_modules && rm package-lock.json && npm i` ([b460002](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/b460002d4743d1e31e46ed0d83454d774ca0be46))
- ts error ([62f36e2](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/62f36e28c3da71008f50fc7c18f6440345747706))
- update lockfile ([f569be5](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/f569be571ada1c237685139257fdbebfdee10f67))

## [1.7.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.8...v1.7.0) (2025-10-03)

### Features

- **deps:** update all major dependencies ([4800299](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/4800299692ce5313109cecc93c472827c28958bc))

## [1.6.8](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.7...v1.6.8) (2025-07-10)

### Bug Fixes

- bump sanity dep ranges ([5a053ba](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/5a053ba4a3017540b7c5aa4407afa04a10087778))

## [1.6.7](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.6...v1.6.7) (2024-12-17)

### Bug Fixes

- make react 19 compatible ([801900c](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/801900cc228876bc762736194b30158401e0ef78))

## [1.6.6](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.5...v1.6.6) (2024-10-14)

### Bug Fixes

- **hooks:** optimize useProjectUsers hook ([fb77918](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/fb7791882a97c276691af8234207ebb98c7e95a1))
- **type:** use proper types ([44b661e](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/44b661ef17505f243104353f5f858f43c6f37507))

## [1.6.5](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.4...v1.6.5) (2024-05-28)

### Bug Fixes

- update plugin utils config ([cd98f01](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/cd98f01b629b68038efc59a2d11e5fab05a0c31d))
- update semver ([9f08be3](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/9f08be33cdac2a337fa52c6309b6c0153799b6e9))

## [1.6.4](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.3...v1.6.4) (2024-01-19)

### Bug Fixes

- update peer deps ([1b46d43](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/1b46d43758f046dcb86442618f9adc735432606a))

## [1.6.3](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.2...v1.6.3) (2024-01-16)

### Bug Fixes

- update dependencies ([1f38183](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/1f38183ea7cdc3bd44bd7f9d02f2035fbf54b530))

## [1.6.2](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.1...v1.6.2) (2023-06-12)

### Bug Fixes

- memoize params + options ([71d93c0](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/71d93c00d93a215f6afbb967ba6528734bcd21a9))

## [1.6.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.6.0...v1.6.1) (2023-05-04)

### Bug Fixes

- stop retrying on error ([7b739ac](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/7b739ac24472d129c6186faea5a956053f354b8a))

## [1.6.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.5.0...v1.6.0) (2023-05-03)

### Features

- improve listener options type ([8efccf2](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/8efccf22724c8b672dea727b65c4b15f66308ddf))

## [1.5.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.4.1...v1.5.0) (2023-03-31)

### Features

- add useImagUrlBuilder ([b86cf46](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/b86cf46c4bbb6d9c2aedad03a430075b90bebc81))

## [1.4.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.4.0...v1.4.1) (2023-03-21)

### Bug Fixes

- spelling ([d63f25c](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/d63f25c9020c0cdc29b99be819caa4936c0c3f67))

## [1.4.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.3.2...v1.4.0) (2023-03-21)

### Features

- collapse borders ([b79ee6f](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/b79ee6f58afd97d3ab31cd4f0a8d0a401fbca04e))

## [1.3.2](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.3.1...v1.3.2) (2023-03-21)

### Bug Fixes

- sanity/ui version ([4da7a82](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/4da7a82c0b943b7c57f1a0bc649b62b49bfbd3fd))

## [1.3.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.3.0...v1.3.1) (2023-03-20)

### Bug Fixes

- proper order ([cfecd5a](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/cfecd5a902ea87a2f23201afd87599f88a8e03d4))

## [1.3.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.2.0...v1.3.0) (2023-03-20)

### Features

- programmable labels ([3499b05](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/3499b05b468f0d7965ceac2f79a11673db6c4c42))

## [1.2.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.1.1...v1.2.0) (2023-03-16)

### Features

- rowspan + colspan ([f4c026c](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/f4c026c40deb6c87749eb18fb7413bc9d2083ce5))

### Bug Fixes

- update example ([739982a](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/739982a5d7795f45ad5912b42d808b0ca0345f05))

## [1.1.1](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.1.0...v1.1.1) (2023-03-13)

### Bug Fixes

- add docs, stop some builds ([c857d4b](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/c857d4b8a412a47da139a0094c4377d2e369079f))

## [1.1.0](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.0.3...v1.1.0) (2023-03-13)

### Features

- new 'open in new pane' hook ([6381ec8](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/6381ec87d9741cdb9e1d2402587be4e87a68e91d))

## [1.0.3](https://github.com/SimeonGriggs/sanity-plugin-utils/compare/v1.0.2...v1.0.3) (2023-02-14)

### Bug Fixes

- add package lock ([9fa6fbd](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/9fa6fbdab763f0c4a6dd07941a762d369f18d084))
- export 'UserExtended' ([41478c7](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/41478c77c0cf2d4a986354b828b16b81b4569c66))
- merge ([f179917](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/f1799171b1df51cf4f8abc33d6d5b4a130f99eb3))
- try yarn ([a6917dc](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/a6917dcac5e0257aa1a66512491ac30f6308ebdb))
- update semver preset ([17f4a03](https://github.com/SimeonGriggs/sanity-plugin-utils/commit/17f4a0307ef6b801e64ade60d4c766102f401080))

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
