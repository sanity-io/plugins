# sanity-plugin-markdown

## 10.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 10.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 10.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 10.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 9.0.20

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/client to ^8.17.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 9.0.19

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 9.0.18

### Patch Changes

- [#2236](https://github.com/sanity-io/plugins/pull/2236) [`c407aaa`](https://github.com/sanity-io/plugins/commit/c407aaa3e8cac2ae6e3682e3f3222e691db13030) Thanks [@asciieyes](https://github.com/asciieyes)! - Change selected text color in markdown block for better contrast on desktop

## 9.0.17

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 9.0.16

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 9.0.15

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 9.0.14

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 9.0.13

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 9.0.12

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1922](https://github.com/sanity-io/plugins/pull/1922) [`22c8082`](https://github.com/sanity-io/plugins/commit/22c8082f6ecc377dd1978267d849113cd2477b49) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to v8

## 9.0.11

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/client to ^7.26.2 and @sanity/ui to ^4.0.1

## 9.0.10

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 9.0.9

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 9.0.8

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 9.0.7

### Patch Changes

- [#1667](https://github.com/sanity-io/plugins/pull/1667) [`4b2545b`](https://github.com/sanity-io/plugins/commit/4b2545be1b314e2c9fb9d4519312722328c45461) Thanks [@stipsan](https://github.com/stipsan)! - Move `@sanity/client` from inlined/dev dependencies to a regular dependency

## 9.0.6

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 9.0.5

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 9.0.4

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 9.0.3

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 9.0.2

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior. The `sanity-plugin-markdown/next` entry point is unchanged, but its file inside the published `dist` folder is renamed from `indexNext.js` to `next.js`.

## 9.0.1

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 9.0.0

### Major Changes

- [#1354](https://github.com/sanity-io/plugins/pull/1354) [`3217cf8`](https://github.com/sanity-io/plugins/commit/3217cf801b2e84f41336d6ffa097dd77289a0383) Thanks [@stipsan](https://github.com/stipsan)! - Drop the CommonJS build and publish ESM only

  The plugin is now published as ESM only and no longer ships a CommonJS (`require`) build. Sanity Studio v5+ is pure ESM and the supported Node.js versions handle `require(esm)`, so a separate CommonJS build is no longer needed and only risks two copies of the code ending up in the module tree.

## 8.0.7

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 8.0.6

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 8.0.5

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 8.0.4

### Patch Changes

- [`f095119`](https://github.com/sanity-io/plugins/commit/f095119fd1c15df506e794a9f6683c900eb19feb) Thanks [@stipsan](https://github.com/stipsan)! - Fix issue with `sanity schema extract` throwing `Unknown file extension ".css"` errors

## 8.0.3

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 8.0.2

### Patch Changes

- [`61bd460`](https://github.com/sanity-io/plugins/commit/61bd46026d73147b9f8a51a82fba186927327c4e) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

## 8.0.1

### Patch Changes

- [`764cf28`](https://github.com/sanity-io/plugins/commit/764cf281176986d009e7ec8d32e5fa050ca20edb) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-compiler-runtime` dep

## 8.0.0

### Major Changes

- [`20c43ac`](https://github.com/sanity-io/plugins/commit/20c43ac07e632ce5d75fd8bd9a47938e377b476b) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio V5

## 7.0.4

### Patch Changes

- [`7074855`](https://github.com/sanity-io/plugins/commit/7074855ecf139da7d7952963a12589a8f464bd0f) Thanks [@stipsan](https://github.com/stipsan)! - Fix linter issues

## 7.0.3

### Patch Changes

- [`69a8d2f`](https://github.com/sanity-io/plugins/commit/69a8d2f8ce1e8f5b342e7066dbc79a20b6687abe) Thanks [@stipsan](https://github.com/stipsan)! - Declare support for Studio v5

## 7.0.2

### Patch Changes

- [#169](https://github.com/sanity-io/plugins/pull/169) [`9d690d7`](https://github.com/sanity-io/plugins/commit/9d690d751132a9b20a13b447f4393e7e3f9b0828) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/ui to ^3.1.11

- [`45ed942`](https://github.com/sanity-io/plugins/commit/45ed942824ab4316d88bf7c49641164643ea519c) Thanks [@stipsan](https://github.com/stipsan)! - Use babel-plugin-styled-components to optimize styled components

## 7.0.1

### Patch Changes

- [`e9d5c25`](https://github.com/sanity-io/plugins/commit/e9d5c2564f44a9f27e58d8416f7e1f0f1c4faddb) Thanks [@stipsan](https://github.com/stipsan)! - Add missing `./next` export

## 7.0.0

### Major Changes

- [#156](https://github.com/sanity-io/plugins/pull/156) [`ea6b4ca`](https://github.com/sanity-io/plugins/commit/ea6b4caa7ae94997d71aa34985c86f0a22908430) Thanks [@stipsan](https://github.com/stipsan)! - No longer export CJS only ESM, use React Compiler

### Patch Changes

- [#156](https://github.com/sanity-io/plugins/pull/156) [`ea6b4ca`](https://github.com/sanity-io/plugins/commit/ea6b4caa7ae94997d71aa34985c86f0a22908430) Thanks [@stipsan](https://github.com/stipsan)! - Setup npm Trusted Publishing

## [5.1.3](https://github.com/sanity-io/sanity-plugin-markdown/compare/v5.1.2...v5.1.3) (2025-07-25)

### Bug Fixes

- handle focus without regress ([404258a](https://github.com/sanity-io/sanity-plugin-markdown/commit/404258a0de21e7094e5b4049e4882fa93263383c)), closes [#109](https://github.com/sanity-io/sanity-plugin-markdown/issues/109)

## [5.1.2](https://github.com/sanity-io/sanity-plugin-markdown/compare/v5.1.1...v5.1.2) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#110](https://github.com/sanity-io/sanity-plugin-markdown/issues/110)) ([fdb99bb](https://github.com/sanity-io/sanity-plugin-markdown/commit/fdb99bb3a49ec5b397a8472f036f4db2fbd8418b))

## [5.1.1](https://github.com/sanity-io/sanity-plugin-markdown/compare/v5.1.0...v5.1.1) (2025-06-05)

### Bug Fixes

- forward focus state ([87e02f2](https://github.com/sanity-io/sanity-plugin-markdown/commit/87e02f2295c5f0e34f7cbff22877d0634d9b364d))

## [5.1.0](https://github.com/sanity-io/sanity-plugin-markdown/compare/v5.0.0...v5.1.0) (2025-03-07)

### Features

- add react 19 to peer deps ([6f41a72](https://github.com/sanity-io/sanity-plugin-markdown/commit/6f41a7248553edc28708d8b142a1bf491d02d2cf))

## [5.0.0](https://github.com/sanity-io/sanity-plugin-markdown/compare/v4.1.2...v5.0.0) (2024-09-09)

### ⚠ BREAKING CHANGES

- upgrade to `@sanity/ui` v2 (#100)

### Features

- upgrade to `@sanity/ui` v2 ([#100](https://github.com/sanity-io/sanity-plugin-markdown/issues/100)) ([6575f83](https://github.com/sanity-io/sanity-plugin-markdown/commit/6575f8311ad2ee3a0a42d61c4556dc595ef7e8ce))

## [4.1.2](https://github.com/sanity-io/sanity-plugin-markdown/compare/v4.1.1...v4.1.2) (2024-04-12)

### Bug Fixes

- **core:** updated styled-components peer dependency ([#95](https://github.com/sanity-io/sanity-plugin-markdown/issues/95)) ([b94cce9](https://github.com/sanity-io/sanity-plugin-markdown/commit/b94cce97de11a20ef379ab594df48a95f4c6a03a))

## [4.1.1](https://github.com/sanity-io/sanity-plugin-markdown/compare/v4.1.0...v4.1.1) (2024-01-15)

### Bug Fixes

- **deps:** update dependency @sanity/ui to v1.3.3 ([#53](https://github.com/sanity-io/sanity-plugin-markdown/issues/53)) ([489e9f0](https://github.com/sanity-io/sanity-plugin-markdown/commit/489e9f04a7720a542784ec64ca7873b816ab2526))
- use typed theme object and optional chain access for selectable colors ([e5627c4](https://github.com/sanity-io/sanity-plugin-markdown/commit/e5627c4c68b358c66b1d18017c4e9cf410486622))

## [4.1.0](https://github.com/sanity-io/sanity-plugin-markdown/compare/v4.0.0...v4.1.0) (2023-03-02)

### Features

- next.js pages compatability - see readme for details ([288398b](https://github.com/sanity-io/sanity-plugin-markdown/commit/288398bd01169f00467bed8e51760f055427c5be))

## [4.0.0](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.1...v4.0.0) (2023-01-12)

### ⚠ BREAKING CHANGES

- easymde is now a required peer dependency which must be installed as well.

### Features

- now uses type react-simplemde-editor as editor ([79b481e](https://github.com/sanity-io/sanity-plugin-markdown/commit/79b481e6eedb0a83f2a265ef17b5ed9821b30128))
- override image-url generation with options.imageUrl ([b95250b](https://github.com/sanity-io/sanity-plugin-markdown/commit/b95250b6cbeeebeb4b7538e0a3ad151619155fdd))

### Bug Fixes

- **deps:** applied npx @sanity/plugin-kit inject ([082a732](https://github.com/sanity-io/sanity-plugin-markdown/commit/082a7324199cb2cddd9fc73d6f456b6fadd197c4))
- preview styles ([1852211](https://github.com/sanity-io/sanity-plugin-markdown/commit/18522110b164a76b7fd3fce52a839d6ee4f66e76))

## [3.0.1](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0...v3.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity ^3.0.0 (works with rc.3) ([0efb593](https://github.com/sanity-io/sanity-plugin-markdown/commit/0efb5934319dee08542af4fd8bbc7b7e01118e44))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-markdown/compare/v2.1.1...v3.0.0) (2022-11-17)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio V2.
  Also note that it does not currently work in next.js.
- This breaks drag-and-drop image uploads for now.
  react-mde did not play nice with Studio v3 production build, so a replacement had to be found.
  react-md-editor was chosen for now.
- This version no longer works in Studio v2

### Features

- initial Sanity Studio v3 release ([4af0f97](https://github.com/sanity-io/sanity-plugin-markdown/commit/4af0f9768b89540074abeeb8fc13f2b935c51f62))
- initial studio v3 version ([a991cb0](https://github.com/sanity-io/sanity-plugin-markdown/commit/a991cb0c9e55056b92ff71cd407b09ee913bb8b9))
- replaced react-mde with react-md-editor for editing ([#30](https://github.com/sanity-io/sanity-plugin-markdown/issues/30)) ([f1ddaea](https://github.com/sanity-io/sanity-plugin-markdown/commit/f1ddaea59dca3dd90a307888b9f1cf7b0823b425))
- restored drag-and-drop and paste image functionality (without progressbar) ([90676f1](https://github.com/sanity-io/sanity-plugin-markdown/commit/90676f1448dad6501950e7b0d939201a8eb853a6))

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([2194095](https://github.com/sanity-io/sanity-plugin-markdown/commit/2194095e4a9b3d93ffdcc02c9127d48cf13fecf6))
- **deps:** dev-preview.21 ([63f2394](https://github.com/sanity-io/sanity-plugin-markdown/commit/63f2394badd0ebe40eca94c5e3452502f3a3d88d))
- **deps:** dev-preview.22 ([653dc00](https://github.com/sanity-io/sanity-plugin-markdown/commit/653dc00a440fffff4f786a9e95faf663d4674b42))
- **deps:** dev-preview.22 ([5d9f777](https://github.com/sanity-io/sanity-plugin-markdown/commit/5d9f777d54b33a40b62818e67f1494b18f256881))
- **deps:** pkg-utils & @sanity/plugin-kit ([ce62e67](https://github.com/sanity-io/sanity-plugin-markdown/commit/ce62e67168307ca5ceb7528198aeb06a4748246b))
- **deps:** sanity 3.0.0-dev-preview.17 and sanity/ui 0.38 ([922705f](https://github.com/sanity-io/sanity-plugin-markdown/commit/922705f27570bd212f8cb136111ea5454c12c815))
- **deps:** update dependency @sanity/plugin-kit to ^2.0.9 ([#36](https://github.com/sanity-io/sanity-plugin-markdown/issues/36)) ([34a92ab](https://github.com/sanity-io/sanity-plugin-markdown/commit/34a92abade6b32499623afaf9aee82684471a0e2))

## [3.0.0-v3-studio.7](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([ce62e67](https://github.com/sanity-io/sanity-plugin-markdown/commit/ce62e67168307ca5ceb7528198aeb06a4748246b))

## [3.0.0-v3-studio.6](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-11-04)

### Bug Fixes

- **deps:** update dependency @sanity/plugin-kit to ^2.0.9 ([#36](https://github.com/sanity-io/sanity-plugin-markdown/issues/36)) ([34a92ab](https://github.com/sanity-io/sanity-plugin-markdown/commit/34a92abade6b32499623afaf9aee82684471a0e2))

## [3.0.0-v3-studio.5](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([2194095](https://github.com/sanity-io/sanity-plugin-markdown/commit/2194095e4a9b3d93ffdcc02c9127d48cf13fecf6))

## [3.0.0-v3-studio.4](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-10-27)

### Bug Fixes

- **deps:** dev-preview.22 ([653dc00](https://github.com/sanity-io/sanity-plugin-markdown/commit/653dc00a440fffff4f786a9e95faf663d4674b42))
- **deps:** dev-preview.22 ([5d9f777](https://github.com/sanity-io/sanity-plugin-markdown/commit/5d9f777d54b33a40b62818e67f1494b18f256881))

## [3.0.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.2...v3.0.0-v3-studio.3) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([63f2394](https://github.com/sanity-io/sanity-plugin-markdown/commit/63f2394badd0ebe40eca94c5e3452502f3a3d88d))

## [3.0.0-v3-studio.2](https://github.com/sanity-io/sanity-plugin-markdown/compare/v3.0.0-v3-studio.1...v3.0.0-v3-studio.2) (2022-09-15)

### Bug Fixes

- **deps:** sanity 3.0.0-dev-preview.17 and sanity/ui 0.38 ([922705f](https://github.com/sanity-io/sanity-plugin-markdown/commit/922705f27570bd212f8cb136111ea5454c12c815))

## [3.0.0-v3-studio.1](https://github.com/sanity-io/sanity-plugin-markdown/compare/v2.1.1...v3.0.0-v3-studio.1) (2022-08-26)

### ⚠ BREAKING CHANGES

- This breaks drag-and-drop image uploads for now.
  react-mde did not play nice with Studio v3 production build, so a replacement had to be found.
  react-md-editor was chosen for now.
- This version no longer works in Studio v2

### Features

- initial studio v3 version ([a991cb0](https://github.com/sanity-io/sanity-plugin-markdown/commit/a991cb0c9e55056b92ff71cd407b09ee913bb8b9))
- replaced react-mde with react-md-editor for editing ([#30](https://github.com/sanity-io/sanity-plugin-markdown/issues/30)) ([f1ddaea](https://github.com/sanity-io/sanity-plugin-markdown/commit/f1ddaea59dca3dd90a307888b9f1cf7b0823b425))
