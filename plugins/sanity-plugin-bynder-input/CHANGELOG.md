# sanity-plugin-bynder-input

## 6.1.1

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update `@bynder/compact-view` to v7 and `video.js` to v8, so video previews load the video.js 8 player and stylesheet

## 6.1.0

### Minor Changes

- [#2593](https://github.com/sanity-io/plugins/pull/2593) [`194772d`](https://github.com/sanity-io/plugins/commit/194772df09f0b299a74d21800acb06d845b8eef3) Thanks [@stipsan](https://github.com/stipsan)! - Add multi-select Bynder asset insertion for array fields containing `bynder.asset` items via Compact View's `MultiSelect` mode.

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 6.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 6.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Build the Bynder compact view overlay stylesheet without vanilla-extract. It still ships as the `./bundle.css` export with the same rules.

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 6.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 5.1.7

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - `BynderDiff` now loads its implementation on demand with its own loading state, so the Studio diff internals it uses are no longer loaded with the schema.

## 5.1.6

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 5.1.5

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 5.1.4

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - Build the vanilla-extract styles with `identifiers: 'safe'`, so every release gets its own class names. The previous hash covered only the package name and file path, so a release that reordered a file's styles reused the class names of the previous release for different rules, and a page that loaded the stylesheets of both releases styled elements with the wrong rules.

## 5.1.3

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 5.1.2

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2117](https://github.com/sanity-io/plugins/pull/2117) [`3c50600`](https://github.com/sanity-io/plugins/commit/3c506000c456cf11eb3ea3fa753c13c7ce84c9e5) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @bynder/compact-view to ^6.1.0

## 5.1.1

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 5.1.0

### Minor Changes

- [#1958](https://github.com/sanity-io/plugins/pull/1958) [`af03610`](https://github.com/sanity-io/plugins/commit/af03610a887d1c9a080ca60fec76041994cf8979) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@bynder/compact-view` to 6, which declares React 19 in its peer dependencies. Installing the plugin no longer needs the stale-peer-range workaround (`--legacy-peer-deps` on npm, `peerDependencyRules.allowedVersions` on pnpm).

  Compact View 6 also reuses an already-attached shadow root instead of throwing on a second `attachShadow()` call, so the plugin no longer has to keep its modal's shadow root slotted to survive re-run passive effects (`<StrictMode>`, panes hidden and shown with `<Activity>`).

  Note that Compact View 6 declares its own runtime dependencies (`styled-components`, `axios`, `zustand`, `@sentry/browser`, `use-debounce`, `react-intersection-observer`) instead of vendoring them, so they now appear in your dependency tree and dedupe against the copies Sanity Studio already ships.

## 5.0.6

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 5.0.5

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 5.0.4

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 5.0.3

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 5.0.2

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 5.0.1

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 5.0.0

### Major Changes

- [#1553](https://github.com/sanity-io/plugins/pull/1553) [`387896a`](https://github.com/sanity-io/plugins/commit/387896ab86d98e224fc3591686c184da3ed64dfc) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix the Bynder Compact View modal not appearing in Sanity Studio v6 (and blocking clicks after closing) by upgrading `@bynder/compact-view` to 5.4.0 and styling its modal container from the plugin.

  Breaking: `@bynder/compact-view` is now a regular dependency of the plugin instead of being patched and bundled into it, and it doesn't declare React 19 in its peer dependencies yet. Installing may require allowing the stale peer range — npm: `--legacy-peer-deps`, pnpm: `peerDependencyRules.allowedVersions` — see the README for details.

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 4.1.7

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 4.1.6

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 4.1.5

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 4.1.4

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 4.1.3

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 4.1.2

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 4.1.1

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 4.1.0

### Minor Changes

- [#889](https://github.com/sanity-io/plugins/pull/889) [`be9fc64`](https://github.com/sanity-io/plugins/commit/be9fc64b996e10abff53f94947ac0d19d554cd8a) Thanks [@estreske](https://github.com/estreske)! - Add `persistRawFields` option to opt out of persisting the full raw Bynder asset payload. Available both on `bynderInputPlugin({...})` as a Studio-wide default and on a `bynder.asset` field's `options` as a per-field override. Defaults to `true` so existing documents and behavior are unchanged.

## 4.0.4

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 4.0.3

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 4.0.2

### Patch Changes

- [`61bd460`](https://github.com/sanity-io/plugins/commit/61bd46026d73147b9f8a51a82fba186927327c4e) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

## 4.0.1

### Patch Changes

- [`764cf28`](https://github.com/sanity-io/plugins/commit/764cf281176986d009e7ec8d32e5fa050ca20edb) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-compiler-runtime` dep

## 4.0.0

### Major Changes

- [`20c43ac`](https://github.com/sanity-io/plugins/commit/20c43ac07e632ce5d75fd8bd9a47938e377b476b) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio V5

## 3.0.5

### Patch Changes

- [`7074855`](https://github.com/sanity-io/plugins/commit/7074855ecf139da7d7952963a12589a8f464bd0f) Thanks [@stipsan](https://github.com/stipsan)! - Fix linter issues

## 3.0.4

### Patch Changes

- [`69a8d2f`](https://github.com/sanity-io/plugins/commit/69a8d2f8ce1e8f5b342e7066dbc79a20b6687abe) Thanks [@stipsan](https://github.com/stipsan)! - Declare support for Studio v5

## 3.0.3

### Patch Changes

- [#182](https://github.com/sanity-io/plugins/pull/182) [`1a1713c`](https://github.com/sanity-io/plugins/commit/1a1713ccdc11db31a4e442359f14df529ffc9201) Thanks [@phettler](https://github.com/phettler)! - Enhance BynderInput component with improved asset handling and preview options based on issue 149
  - Added support for field-level options in Bynder asset configuration.
  - Updated asset handling to safely access nested properties.
  - Improved media data structure for backward compatibility.
  - Adjusted image preview styling and added support for document types.
  - Refactored button text based on asset presence.

## 3.0.2

### Patch Changes

- [#151](https://github.com/sanity-io/plugins/pull/151) [`e100889`](https://github.com/sanity-io/plugins/commit/e1008891c8f9dd694631e3c9f977197da13de9ad) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency video.js to ^7.21.7

## 3.0.1

### Patch Changes

- [`637b578`](https://github.com/sanity-io/plugins/commit/637b5789359c334b59a48c8b050b00fc73759b6f) Thanks [@stipsan](https://github.com/stipsan)! - Lazy load the video player

## 3.0.0

### Major Changes

- [#144](https://github.com/sanity-io/plugins/pull/144) [`fd5eb7d`](https://github.com/sanity-io/plugins/commit/fd5eb7df38ae2a9aa49654dcd11b298207f59718) Thanks [@stipsan](https://github.com/stipsan)! - Updates Bynder Compact View from 3.x.x to 5.1.1
  This will introduce a [number of improvements](https://developer-docs.bynder.com/ui-components#history) and features for the plugin.
  Secondly, it migrates from CDN script installation to an npm package, which will eliminate the risks associated with it. And on top of that

  Update required a breaking change in the API of the plugin.

  From the plugin perspective, migration should be straightforward; however, there is also a breaking change in the UCV regarding `AssetFilterJson`, so it might require more attention.

  Thank you @Shastel!

- [#144](https://github.com/sanity-io/plugins/pull/144) [`fd5eb7d`](https://github.com/sanity-io/plugins/commit/fd5eb7df38ae2a9aa49654dcd11b298207f59718) Thanks [@stipsan](https://github.com/stipsan)! - Requires Sanity Studio v4, removes CJS export, adds support for React 19, uses React Compiler to optimize components, moved to plugins monorepo

### Minor Changes

- [#144](https://github.com/sanity-io/plugins/pull/144) [`fd5eb7d`](https://github.com/sanity-io/plugins/commit/fd5eb7df38ae2a9aa49654dcd11b298207f59718) Thanks [@stipsan](https://github.com/stipsan)! - Updated from `@sanity/ui` v1 to v3

### Patch Changes

- [`46526ed`](https://github.com/sanity-io/plugins/commit/46526ed53b09ca1f1f96fe30749657572588f613) Thanks [@stipsan](https://github.com/stipsan)! - Removed `@sanity/incompatible-plugin` dependency

- [#144](https://github.com/sanity-io/plugins/pull/144) [`fd5eb7d`](https://github.com/sanity-io/plugins/commit/fd5eb7df38ae2a9aa49654dcd11b298207f59718) Thanks [@stipsan](https://github.com/stipsan)! - Improved lazy loading

## [2.3.1](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v2.3.0...v2.3.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges + update main.yml ([#29](https://github.com/sanity-io/sanity-plugin-bynder-input/issues/29)) ([fa463c0](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/fa463c0e56570be7ad0cb63405c5a87051873d03))

## [2.3.0](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v2.2.0...v2.3.0) (2025-06-10)

### Features

- support selectedFile.url for DAT & Derivatives ([e064909](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/e064909b75836ba0e853b93b811388b8f165534b))

## [2.2.0](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v2.1.0...v2.2.0) (2025-03-21)

### Features

- adds width and height to schema definition ([84d54ac](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/84d54acd0eccbfc73a56738233d91a2f7d09f4c5))
- pass the asset dimensions down to the sanity object ([6fe3a1c](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/6fe3a1c83125f5a00c64fabcf20b4b92d162ea78))

## [2.1.0](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v2.0.1...v2.1.0) (2024-09-30)

### Features

- **configuration:** adds support for assetFilter option ([#17](https://github.com/sanity-io/sanity-plugin-bynder-input/issues/17)) ([9726a4b](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/9726a4b6e844588b19ba82aefd8f0437e2e618d9))

## [2.0.1](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v2.0.0...v2.0.1) (2022-12-21)

### Bug Fixes

- **docs:** install command ([fa36b94](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/fa36b94c2b136db64acb0162674c92bffb054063))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-bynder-input/compare/v1.4.0...v2.0.0) (2022-12-21)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2

### Features

- initial Sanity Studio v3 version ([ebd5e15](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/ebd5e150a4a5b2bcd2f63a1e5e001e7ab3f41788))

### Bug Fixes

- improved typings, diff component and readme ([f73d82a](https://github.com/sanity-io/sanity-plugin-bynder-input/commit/f73d82ab43b18d5503bba8c0ae24cef39d129005))
