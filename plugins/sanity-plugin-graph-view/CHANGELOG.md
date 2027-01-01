# sanity-plugin-graph-view

## 6.0.4

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update `bezier-easing` to v3 and `react-force-graph-2d` to `^1.29.4`

## 6.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 6.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 6.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 6.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 5.0.32

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 5.0.31

### Patch Changes

- [#2335](https://github.com/sanity-io/plugins/pull/2335) [`5888e0a`](https://github.com/sanity-io/plugins/commit/5888e0aec923e57d8d55b4c39a399ff65ebc0239) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `polished` dependency. Graph colours now use `rgba` from `@sanity/ui/theme`, which produces the same values.

## 5.0.30

### Patch Changes

- [#2334](https://github.com/sanity-io/plugins/pull/2334) [`79117df`](https://github.com/sanity-io/plugins/commit/79117df704f1f46fd57368d8fba9f25d44ae7611) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `uuid` dependency. Session ids are now created with the built-in `crypto.randomUUID()`.

## 5.0.29

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 5.0.28

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 5.0.27

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 5.0.26

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2122](https://github.com/sanity-io/plugins/pull/2122) [`6ef4a5c`](https://github.com/sanity-io/plugins/commit/6ef4a5c8f6567ab193277095c81d52bd21f9db77) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-force-graph-2d to ^1.29.2

## 5.0.25

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 5.0.24

### Patch Changes

- [#1991](https://github.com/sanity-io/plugins/pull/1991) [`49337b4`](https://github.com/sanity-io/plugins/commit/49337b46a970565cba289c91a21c48f2edbdb077) Thanks [@stipsan](https://github.com/stipsan)! - Replace `deep-equal` with `dequal/lite` for the reference-list comparison on live mutations. The previous comparator cost ~180µs per call regardless of input and added ~52 KB (minified) of transitive polyfill code to the studio bundle; `dequal/lite` is ~500 bytes and 400–10,000x faster on these string arrays.

## 5.0.23

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 5.0.22

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

## 5.0.21

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 5.0.20

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 5.0.19

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- [#1693](https://github.com/sanity-io/plugins/pull/1693) [`fc7c0cf`](https://github.com/sanity-io/plugins/commit/fc7c0cf0f9b925f08aea7262c2baba4b98eba3ee) Thanks [@stipsan](https://github.com/stipsan)! - Fix theme interpolation typings so they compile against regular `styled-components` v6.4

## 5.0.18

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 5.0.17

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 5.0.16

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 5.0.15

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 5.0.14

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 5.0.13

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 5.0.12

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 5.0.11

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 5.0.10

### Patch Changes

- [#1436](https://github.com/sanity-io/plugins/pull/1436) [`512e629`](https://github.com/sanity-io/plugins/commit/512e6299df682ee810293de597d23581cc408b9c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency uuid to ^14.0.1

## 5.0.9

### Patch Changes

- [#1093](https://github.com/sanity-io/plugins/pull/1093) [`2afa5b9`](https://github.com/sanity-io/plugins/commit/2afa5b9cd7a565faf4c838f78e2093620aca05d2) Thanks [@stipsan](https://github.com/stipsan)! - Fix crash on load by importing `ForceGraph2D` from `react-force-graph-2d` instead of the umbrella `react-force-graph` package, which pulled in VR/AR builds that reference an undefined global `AFRAME`

## 5.0.8

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 5.0.7

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 5.0.6

### Patch Changes

- [#848](https://github.com/sanity-io/plugins/pull/848) [`f00244d`](https://github.com/sanity-io/plugins/commit/f00244d56ea7ea20903f7a22202dff061e4502ea) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency uuid to v14 [SECURITY]

## 5.0.5

### Patch Changes

- [#618](https://github.com/sanity-io/plugins/pull/618) [`40bc9d3`](https://github.com/sanity-io/plugins/commit/40bc9d3d1e05c0e4be7bd59c917a6697751eeb65) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency react-force-graph to v1.48.2

## 5.0.4

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 5.0.3

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 5.0.2

### Patch Changes

- [`61bd460`](https://github.com/sanity-io/plugins/commit/61bd46026d73147b9f8a51a82fba186927327c4e) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

## 5.0.1

### Patch Changes

- [`764cf28`](https://github.com/sanity-io/plugins/commit/764cf281176986d009e7ec8d32e5fa050ca20edb) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-compiler-runtime` dep

## 5.0.0

### Major Changes

- [`20c43ac`](https://github.com/sanity-io/plugins/commit/20c43ac07e632ce5d75fd8bd9a47938e377b476b) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio V5

## 4.0.1

### Patch Changes

- [`e921d32`](https://github.com/sanity-io/plugins/commit/e921d32eefa7c3bd9bc4c00cb083284812bcaa78) Thanks [@stipsan](https://github.com/stipsan)! - `key` should always be first

## 4.0.0

### Major Changes

- [#251](https://github.com/sanity-io/plugins/pull/251) [`70f2ee3`](https://github.com/sanity-io/plugins/commit/70f2ee30f29e331f4996521101ff86ae73af3f3a) Thanks [@stipsan](https://github.com/stipsan)! - Drop CJS exports, this package is now ESM-only

## 3.2.5

### Patch Changes

- [`7074855`](https://github.com/sanity-io/plugins/commit/7074855ecf139da7d7952963a12589a8f464bd0f) Thanks [@stipsan](https://github.com/stipsan)! - Fix linter issues

## 3.2.4

### Patch Changes

- [`69a8d2f`](https://github.com/sanity-io/plugins/commit/69a8d2f8ce1e8f5b342e7066dbc79a20b6687abe) Thanks [@stipsan](https://github.com/stipsan)! - Declare support for Studio v5

## 3.2.3

### Patch Changes

- [`45ed942`](https://github.com/sanity-io/plugins/commit/45ed942824ab4316d88bf7c49641164643ea519c) Thanks [@stipsan](https://github.com/stipsan)! - Use babel-plugin-styled-components to optimize styled components

## 3.2.2

### Patch Changes

- [`8379d76`](https://github.com/sanity-io/plugins/commit/8379d76d81cf90e289b80e5099ff5e19b7b88f11) Thanks [@stipsan](https://github.com/stipsan)! - add back missing `require` condition

## 3.2.1

### Patch Changes

- [#130](https://github.com/sanity-io/plugins/pull/130) [`4399a30`](https://github.com/sanity-io/plugins/commit/4399a3093607d330942791e2f23981906cb8b56d) Thanks [@stipsan](https://github.com/stipsan)! - Improve quality of generated dts

## 3.2.0

### Minor Changes

- [#98](https://github.com/sanity-io/plugins/pull/98) [`56c3cdf`](https://github.com/sanity-io/plugins/commit/56c3cdf64f04bdde9dafd747f3b56dd122c9a335) Thanks [@stipsan](https://github.com/stipsan)! - Add React Compiler

## 3.1.1

### Patch Changes

- [#88](https://github.com/sanity-io/plugins/pull/88) [`61a56db`](https://github.com/sanity-io/plugins/commit/61a56dbc07d4cf96c239617ce10ec9a3d93a30e1) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade styled-components to v6

- [#84](https://github.com/sanity-io/plugins/pull/84) [`8089b4a`](https://github.com/sanity-io/plugins/commit/8089b4aba9a079a59d3cd79d13cdf81b21be232d) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency deep-equal to ^2.2.3

- [#85](https://github.com/sanity-io/plugins/pull/85) [`c6b1fab`](https://github.com/sanity-io/plugins/commit/c6b1fab40f7b01a097423f2a3afe38f8b604f687) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency polished to ^4.3.1

- [#93](https://github.com/sanity-io/plugins/pull/93) [`8d49e63`](https://github.com/sanity-io/plugins/commit/8d49e636314bd952fdfae3a4df6a5602923733af) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/color to v3

- [#94](https://github.com/sanity-io/plugins/pull/94) [`7b1658c`](https://github.com/sanity-io/plugins/commit/7b1658ccfe8feb9a0fed4873f8be3197599c33c8) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/ui to v3

- [#97](https://github.com/sanity-io/plugins/pull/97) [`bbaa023`](https://github.com/sanity-io/plugins/commit/bbaa023b2674df88cb0e063ed774b883832ea316) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade uuid to v13

- [#87](https://github.com/sanity-io/plugins/pull/87) [`b7db9f2`](https://github.com/sanity-io/plugins/commit/b7db9f2378d342f83cb61f4c42574cd8d6868c9c) Thanks [@stipsan](https://github.com/stipsan)! - remove `@sanity/client` dependency

## 3.1.0

### Minor Changes

- [#81](https://github.com/sanity-io/plugins/pull/81) [`33d90c3`](https://github.com/sanity-io/plugins/commit/33d90c3af0732b0b8e890cc87e12ab6a95b818b5) Thanks [@stipsan](https://github.com/stipsan)! - Add React lazy loading

## 3.0.0

### Major Changes

- [#77](https://github.com/sanity-io/plugins/pull/77) [`16e61fb`](https://github.com/sanity-io/plugins/commit/16e61fb7a7462e7d61f5c1af18ebcf31e33ee474) Thanks [@stipsan](https://github.com/stipsan)! - Requires Sanity v4 or later

## 2.0.3

### Patch Changes

- [#78](https://github.com/sanity-io/plugins/pull/78) [`54b3c98`](https://github.com/sanity-io/plugins/commit/54b3c9885399f4e285475a242b160b66186b02e8) Thanks [@stipsan](https://github.com/stipsan)! - fix: handle max callstack regression

## 2.0.2

### Patch Changes

- [#73](https://github.com/sanity-io/plugins/pull/73) [`f8c8e93`](https://github.com/sanity-io/plugins/commit/f8c8e93a63f192db71b69ac5fd8f52cc6dd85d73) Thanks [@stipsan](https://github.com/stipsan)! - Setup npm Trusted Publishing

## [2.0.1](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v2.0.0...v2.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity ^3.0.0 (works with rc.3) ([3d8a90d](https://github.com/sanity-io/sanity-plugin-graph-view/commit/3d8a90d899c18dfbd87ae59ffff63c9f30f9a41f))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v1.0.7...v2.0.0) (2022-11-15)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio V2
- this version no longer works in Studio V2

### Features

- initial studio v3 version ([876beb5](https://github.com/sanity-io/sanity-plugin-graph-view/commit/876beb51ed7399f0c21a9ec57fe6e10ee625011a))
- initial V3 release ([4b8049b](https://github.com/sanity-io/sanity-plugin-graph-view/commit/4b8049b7755f935942b3362a41c6d1f9a891ec72))

### Bug Fixes

- **ci:** added semver workflow ([d179815](https://github.com/sanity-io/sanity-plugin-graph-view/commit/d179815f36bd260c8ea6d33a9e66b1e8968700b6))
- **ci:** added semver workflow ([55418d8](https://github.com/sanity-io/sanity-plugin-graph-view/commit/55418d87b50809561e3b844c8ace0e7358ef0734))
- compiled for sanity 3.0.0-rc.0 ([832d252](https://github.com/sanity-io/sanity-plugin-graph-view/commit/832d252f031e15856525264617e65126db606069))
- **deps:** dev-preview.21 ([fc093eb](https://github.com/sanity-io/sanity-plugin-graph-view/commit/fc093ebe8445c48e4ff1943e9667d2ccc29973a4))
- **deps:** dev-preview.22 ([4c70cf3](https://github.com/sanity-io/sanity-plugin-graph-view/commit/4c70cf3944d4e80554697183aeae8186625a44b1))
- **deps:** pkg-utils & @sanity/plugin-kit ([2f80ea9](https://github.com/sanity-io/sanity-plugin-graph-view/commit/2f80ea9f4bacb7aaba700fc5df6d24e3a2af7c61))
- dev-preview.17 compatability ([e173b38](https://github.com/sanity-io/sanity-plugin-graph-view/commit/e173b38b09c4d0e4a6db8952f5cb686aad33797f))
- use new useClient api ([9de6553](https://github.com/sanity-io/sanity-plugin-graph-view/commit/9de65534e88f9623a7c588e5a25cb8321feb5cbb))

## [3.0.0-v3-studio.7](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([2f80ea9](https://github.com/sanity-io/sanity-plugin-graph-view/commit/2f80ea9f4bacb7aaba700fc5df6d24e3a2af7c61))

## [3.0.0-v3-studio.6](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-11-03)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([832d252](https://github.com/sanity-io/sanity-plugin-graph-view/commit/832d252f031e15856525264617e65126db606069))

## [3.0.0-v3-studio.5](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-10-27)

### Bug Fixes

- **deps:** dev-preview.22 ([4c70cf3](https://github.com/sanity-io/sanity-plugin-graph-view/commit/4c70cf3944d4e80554697183aeae8186625a44b1))

## [3.0.0-v3-studio.4](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([fc093eb](https://github.com/sanity-io/sanity-plugin-graph-view/commit/fc093ebe8445c48e4ff1943e9667d2ccc29973a4))

## [3.0.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.2...v3.0.0-v3-studio.3) (2022-09-15)

### Bug Fixes

- use new useClient api ([9de6553](https://github.com/sanity-io/sanity-plugin-graph-view/commit/9de65534e88f9623a7c588e5a25cb8321feb5cbb))

## [3.0.0-v3-studio.2](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.1...v3.0.0-v3-studio.2) (2022-09-14)

### Bug Fixes

- dev-preview.17 compatability ([e173b38](https://github.com/sanity-io/sanity-plugin-graph-view/commit/e173b38b09c4d0e4a6db8952f5cb686aad33797f))

## [3.0.0-v3-studio.1](https://github.com/sanity-io/sanity-plugin-graph-view/compare/v3.0.0-v3-studio.0...v3.0.0-v3-studio.1) (2022-09-14)

### Bug Fixes

- **ci:** added semver workflow ([55418d8](https://github.com/sanity-io/sanity-plugin-graph-view/commit/55418d87b50809561e3b844c8ace0e7358ef0734))
