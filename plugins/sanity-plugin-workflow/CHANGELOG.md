# sanity-plugin-workflow

## 4.0.5

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update dependency `motion` to `^15.0.4`

- [#2656](https://github.com/sanity-io/plugins/pull/2656) [`4ee2274`](https://github.com/sanity-io/plugins/commit/4ee2274208c7539b6123a9fe36ac8e3bb7d2a72a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update dependencies.

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update dependency `@tanstack/react-virtual` to `^3.15.5`

## 4.0.4

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows
- Updated dependencies [[`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739)]:
  - sanity-plugin-utils@3.0.3

## 4.0.3

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package
- Updated dependencies [[`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a)]:
  - sanity-plugin-utils@3.0.2

## 4.0.2

### Patch Changes

- [#2555](https://github.com/sanity-io/plugins/pull/2555) [`228e22c`](https://github.com/sanity-io/plugins/commit/228e22c2b3b22da4b1c52f244340118652430bbc) Thanks [@stipsan](https://github.com/stipsan)! - Fix a type error in the dragged document card's style against Studio v7 builds whose `@sanity/ui` v5 types accept `--*` CSS properties

## 4.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Move styling from vanilla-extract to CSS Modules. The stylesheet still ships as the `./bundle.css` export and keeps the same rules, now with content-hashed class names.
- Updated dependencies [[`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e), [`b7b715f`](https://github.com/sanity-io/plugins/commit/b7b715fb9fd40370f0bf468e138659267d9f28d5)]:
  - sanity-plugin-utils@3.0.1

## 4.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

### Patch Changes

- Updated dependencies [[`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6)]:
  - sanity-plugin-utils@3.0.0

## 3.0.56

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The Workflow tool and the workflow state field now load on demand with their own loading states, so the Studio preview and validation internals they use are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
- Updated dependencies [[`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d)]:
  - sanity-plugin-utils@2.0.26

## 3.0.55

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14
- Updated dependencies [[`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e), [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e), [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e)]:
  - sanity-plugin-utils@2.0.25

## 3.0.54

### Patch Changes

- Updated dependencies [[`80a626b`](https://github.com/sanity-io/plugins/commit/80a626bd5d4ad5657d3d2876651d97c1f0e68905)]:
  - sanity-plugin-utils@2.0.24

## 3.0.53

### Patch Changes

- [#2306](https://github.com/sanity-io/plugins/pull/2306) [`fb78bd7`](https://github.com/sanity-io/plugins/commit/fb78bd7d6ee504af2275cedd7fac32ea106b0fbc) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.10.1

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

- [#2089](https://github.com/sanity-io/plugins/pull/2089) [`7012a8c`](https://github.com/sanity-io/plugins/commit/7012a8c4a785054c28e84b4cdec7a7013a762b8f) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix the workflow Edit button crashing Studio on unpublished documents. Draft and version ids are opened with their published id, so the structure tool no longer throws "editOpsOf does not expect a draft id."
- Updated dependencies [[`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543)]:
  - sanity-plugin-utils@2.0.23

## 3.0.52

### Patch Changes

- [#2220](https://github.com/sanity-io/plugins/pull/2220) [`567479a`](https://github.com/sanity-io/plugins/commit/567479a4cf58665c1a195307226b5a91e118ec47) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.3.0

## 3.0.51

### Patch Changes

- [#2198](https://github.com/sanity-io/plugins/pull/2198) [`c905155`](https://github.com/sanity-io/plugins/commit/c905155393631a2d2468ae160037c81588e45069) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^14.2.0

## 3.0.50

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - Build the vanilla-extract styles with `identifiers: 'safe'`, so every release gets its own class names. The previous hash covered only the package name and file path, so a release that reordered a file's styles reused the class names of the previous release for different rules, and a page that loaded the stylesheets of both releases styled elements with the wrong rules.
- Updated dependencies [[`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3)]:
  - sanity-plugin-utils@2.0.22

## 3.0.49

### Patch Changes

- [#2164](https://github.com/sanity-io/plugins/pull/2164) [`222ad55`](https://github.com/sanity-io/plugins/commit/222ad55b7cb8a42c19b830b59f70612778e36de8) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency motion to ^14.1.0

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4
- Updated dependencies [[`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30)]:
  - sanity-plugin-utils@2.0.21

## 3.0.48

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2109](https://github.com/sanity-io/plugins/pull/2109) [`5bd1c62`](https://github.com/sanity-io/plugins/commit/5bd1c621dd7d4b150be1fbdfd527c11ca348b848) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to v14

- [#2119](https://github.com/sanity-io/plugins/pull/2119) [`df49d14`](https://github.com/sanity-io/plugins/commit/df49d14338ea46f84e23c0cdbcc740cf2f296dad) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.13
- Updated dependencies [[`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59)]:
  - sanity-plugin-utils@2.0.20

## 3.0.47

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses
- Updated dependencies [[`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420)]:
  - sanity-plugin-utils@2.0.19

## 3.0.46

### Patch Changes

- Updated dependencies [[`49337b4`](https://github.com/sanity-io/plugins/commit/49337b46a970565cba289c91a21c48f2edbdb077)]:
  - sanity-plugin-utils@2.0.18

## 3.0.45

### Patch Changes

- [#1967](https://github.com/sanity-io/plugins/pull/1967) [`1f6f54e`](https://github.com/sanity-io/plugins/commit/1f6f54e3ab5d42e38c42c2ccf49c3f275912eedd) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.10

## 3.0.44

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

- Updated dependencies [[`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89)]:
  - sanity-plugin-utils@2.0.17

## 3.0.43

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- Updated dependencies [[`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43)]:
  - sanity-plugin-utils@2.0.16

## 3.0.42

### Patch Changes

- [#1896](https://github.com/sanity-io/plugins/pull/1896) [`908de62`](https://github.com/sanity-io/plugins/commit/908de62920bfcf73dc59ef4a7eb178b438bacac2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^13.1.0

## 3.0.41

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @tanstack/react-virtual to ^3.14.9 and @sanity/ui to ^4.0.1

- Updated dependencies [[`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e)]:
  - sanity-plugin-utils@2.0.15

## 3.0.40

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

- Updated dependencies [[`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8)]:
  - sanity-plugin-utils@2.0.14

## 3.0.39

### Patch Changes

- [#1789](https://github.com/sanity-io/plugins/pull/1789) [`9628df4`](https://github.com/sanity-io/plugins/commit/9628df4c198f066e5ff92da8e0ddfebc85f25939) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.43.0

## 3.0.38

### Patch Changes

- [#1728](https://github.com/sanity-io/plugins/pull/1728) [`ed28fe7`](https://github.com/sanity-io/plugins/commit/ed28fe7ef61da99766471dfeab7ebf1a32110864) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.8

## 3.0.37

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- Updated dependencies [[`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df)]:
  - sanity-plugin-utils@2.0.13

## 3.0.36

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

- Updated dependencies [[`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999), [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999)]:
  - sanity-plugin-utils@2.0.12

## 3.0.35

### Patch Changes

- [#1664](https://github.com/sanity-io/plugins/pull/1664) [`6063d87`](https://github.com/sanity-io/plugins/commit/6063d87a433a45e087737449c78b09ce39e81d01) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.7

- [#1450](https://github.com/sanity-io/plugins/pull/1450) [`5ecc71c`](https://github.com/sanity-io/plugins/commit/5ecc71c51eb297534f879d126ef4a09b9ef1a1f6) Thanks [@stipsan](https://github.com/stipsan)! - Migrate styling from styled-components to vanilla-extract (zero-runtime CSS)

## 3.0.34

### Patch Changes

- Updated dependencies [[`edb64e9`](https://github.com/sanity-io/plugins/commit/edb64e9d45d1c595ea8b9fdabd789c0bc58e9c48)]:
  - sanity-plugin-utils@2.0.11

## 3.0.33

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

- Updated dependencies [[`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616)]:
  - sanity-plugin-utils@2.0.10

## 3.0.32

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

- Updated dependencies [[`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae)]:
  - sanity-plugin-utils@2.0.9

## 3.0.31

### Patch Changes

- [#1573](https://github.com/sanity-io/plugins/pull/1573) [`d0f0ab2`](https://github.com/sanity-io/plugins/commit/d0f0ab215447043dc9046b54be17266d005a3c1c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.6

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

- Updated dependencies [[`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95)]:
  - sanity-plugin-utils@2.0.8

## 3.0.30

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- [#1536](https://github.com/sanity-io/plugins/pull/1536) [`227d4d1`](https://github.com/sanity-io/plugins/commit/227d4d1a7372a025ac772658e83dcaa9523ef02c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.5

- Updated dependencies [[`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166)]:
  - sanity-plugin-utils@2.0.7

## 3.0.29

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

- Updated dependencies [[`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66)]:
  - sanity-plugin-utils@2.0.6

## 3.0.28

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 3.0.27

### Patch Changes

- [#1480](https://github.com/sanity-io/plugins/pull/1480) [`4c8ee7a`](https://github.com/sanity-io/plugins/commit/4c8ee7a1095c54e9698ab4d19cb922c1fb4c3dd8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.42.2

## 3.0.26

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

- Updated dependencies [[`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a)]:
  - sanity-plugin-utils@2.0.5

## 3.0.25

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

- Updated dependencies [[`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880)]:
  - sanity-plugin-utils@2.0.4

## 3.0.24

### Patch Changes

- [#1426](https://github.com/sanity-io/plugins/pull/1426) [`f9b7ed3`](https://github.com/sanity-io/plugins/commit/f9b7ed3bb2f2488781fff5a8f7ec32fbcbe72449) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.41.0

- [#1434](https://github.com/sanity-io/plugins/pull/1434) [`a3f4b12`](https://github.com/sanity-io/plugins/commit/a3f4b12bda72238818db068d70ba8f15bc306f79) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency motion to ^12.42.0

- [#1445](https://github.com/sanity-io/plugins/pull/1445) [`0669928`](https://github.com/sanity-io/plugins/commit/0669928425b19b3bc7d813ba640333b2442c91b8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @tanstack/react-virtual to ^3.14.4

## 3.0.23

### Patch Changes

- [#1377](https://github.com/sanity-io/plugins/pull/1377) [`4f9c0d5`](https://github.com/sanity-io/plugins/commit/4f9c0d50983932fd48a1d2ab7514427c57fe0dcd) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update tanstack-virtual monorepo

## 3.0.22

### Patch Changes

- [#1203](https://github.com/sanity-io/plugins/pull/1203) [`20c5f35`](https://github.com/sanity-io/plugins/commit/20c5f35c0869a0375e515c53ee17b5160fed685e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency motion to ^12.40.0

## 3.0.21

### Patch Changes

- [#1084](https://github.com/sanity-io/plugins/pull/1084) [`c4c28bc`](https://github.com/sanity-io/plugins/commit/c4c28bc4f3706ce57dd1b6fc7d639b20731c1740) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update tanstack-virtual monorepo to ^3.14.2

## 3.0.20

### Patch Changes

- [`7a37fd1`](https://github.com/sanity-io/plugins/commit/7a37fd1653681de5f892de2dea29b83e9b119ff1) Thanks [@stipsan](https://github.com/stipsan)! - use `workspace:^` for prod deps

- Updated dependencies [[`7c1a95c`](https://github.com/sanity-io/plugins/commit/7c1a95c2213555c50bca2fde2af3590abc57c444)]:
  - sanity-plugin-utils@2.0.3

## 3.0.19

### Patch Changes

- Updated dependencies [[`c66b926`](https://github.com/sanity-io/plugins/commit/c66b9269394b2ec45c320580a39069e6fd39dd4d)]:
  - sanity-plugin-utils@2.0.2

## 3.0.18

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

- Updated dependencies [[`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c)]:
  - sanity-plugin-utils@2.0.1

## 3.0.17

### Patch Changes

- Updated dependencies [[`cd2bc3c`](https://github.com/sanity-io/plugins/commit/cd2bc3c3e39c3cb357dd456bc205d1d6d57f441a)]:
  - sanity-plugin-utils@2.0.0

## 3.0.16

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 3.0.15

### Patch Changes

- [#869](https://github.com/sanity-io/plugins/pull/869) [`2a3f19d`](https://github.com/sanity-io/plugins/commit/2a3f19d835dbc75e79cce2a0ccd72b3c561170dd) Thanks [@renovate](https://github.com/apps/renovate)! - Replace deprecated `columns` prop with `gridTemplateColumns` to address @sanity/ui v3.2.0 deprecation warnings

- [#888](https://github.com/sanity-io/plugins/pull/888) [`6f62cbf`](https://github.com/sanity-io/plugins/commit/6f62cbf8cc5f2a41522032f1bd47d27ca5e65a6a) Thanks [@mdinning](https://github.com/mdinning)! - Fix drag-and-drop item positioning issue in workflow columns

  Workflow items would drop one position off from where they were visually placed when dragging within the same column. This was caused by the dragged item remaining in the destination items array during rank calculation.

  **Changes:**

  - Filter out the dragged item when reordering within the same column, aligning with dnd library expectations
  - Fix boundary check for end-of-list drops to correctly identify when dropping at or past the last position

## 3.0.14

### Patch Changes

- [#746](https://github.com/sanity-io/plugins/pull/746) [`3da9ca3`](https://github.com/sanity-io/plugins/commit/3da9ca37674933eb4a385f1783b479f5109ae76c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.36.0

## 3.0.13

### Patch Changes

- [#733](https://github.com/sanity-io/plugins/pull/733) [`1d3c018`](https://github.com/sanity-io/plugins/commit/1d3c018d963e1cba2affd008ceb4efcd1c938ec0) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade @tanstack/react-virtual to ^3.13.22

## 3.0.12

### Patch Changes

- [#709](https://github.com/sanity-io/plugins/pull/709) [`799ed07`](https://github.com/sanity-io/plugins/commit/799ed0797f1074ea20b438d2f13590a8ad8c400a) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.35.0

## 3.0.11

### Patch Changes

- [#693](https://github.com/sanity-io/plugins/pull/693) [`922881c`](https://github.com/sanity-io/plugins/commit/922881c9dcd67c69381755446f62ca97329d55e0) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.34.5

- [#677](https://github.com/sanity-io/plugins/pull/677) [`1f8fe29`](https://github.com/sanity-io/plugins/commit/1f8fe2964767506dc85a1e44baf7eedbe6023ab2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Remove unused dependency `react-fast-compare` and remove unused exported `DragData` type.

## 3.0.10

### Patch Changes

- [#603](https://github.com/sanity-io/plugins/pull/603) [`1fc596d`](https://github.com/sanity-io/plugins/commit/1fc596d6ee3f0dfd104bab0ae7f95a5b71869ddc) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.19

- [#614](https://github.com/sanity-io/plugins/pull/614) [`4cb3a62`](https://github.com/sanity-io/plugins/commit/4cb3a62930c64e3c61d80c7df874c6d5df043570) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.34.3

## 3.0.9

### Patch Changes

- [#556](https://github.com/sanity-io/plugins/pull/556) [`b31e1a7`](https://github.com/sanity-io/plugins/commit/b31e1a79710d6b28459dd3f6db763277a6fb5426) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.30.0

## 3.0.8

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

- [#460](https://github.com/sanity-io/plugins/pull/460) [`f74ac95`](https://github.com/sanity-io/plugins/commit/f74ac95d05e63f124e08d599d635e8d90c870eae) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.27.0

- [#473](https://github.com/sanity-io/plugins/pull/473) [`459423e`](https://github.com/sanity-io/plugins/commit/459423e7fb9dbe35f8ca72a1b95feec58117e7da) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.29.2

- [#463](https://github.com/sanity-io/plugins/pull/463) [`2ce1ce0`](https://github.com/sanity-io/plugins/commit/2ce1ce06fd5d0803a3a1eeb0ff4fe62b53881ae9) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Replace deprecated Sanity UI hooks and remove deprecated props
  - Replaced deprecated `useTimeAgo` hook with `useRelativeTime`
  - Replaced deprecated `useClickOutside` hook with `useClickOutsideEvent`
  - Removed deprecated `onComplete` parameter from document action hooks
  - Removed deprecated `mode` prop from Badge component
  - Migrated from deprecated theme v0 APIs to v2 APIs using `getTheme_v2` helper

## 3.0.7

### Patch Changes

- [#443](https://github.com/sanity-io/plugins/pull/443) [`53e38d3`](https://github.com/sanity-io/plugins/commit/53e38d325712af95f224436aabf839d0fad4c51d) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.26.2

## 3.0.6

### Patch Changes

- [#402](https://github.com/sanity-io/plugins/pull/402) [`8aa5488`](https://github.com/sanity-io/plugins/commit/8aa54888c9e208380cd5b97e10913e1f1204b23b) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.24.3

- [#410](https://github.com/sanity-io/plugins/pull/410) [`1e224cf`](https://github.com/sanity-io/plugins/commit/1e224cfd26aa70503c47177b45af75a94d561a3e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.17

- [#415](https://github.com/sanity-io/plugins/pull/415) [`7986115`](https://github.com/sanity-io/plugins/commit/79861159091fb0403a6586b61effee3ad79d28f2) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.25.0

- [#419](https://github.com/sanity-io/plugins/pull/419) [`46b7c5c`](https://github.com/sanity-io/plugins/commit/46b7c5cc16e913e0b4d47c3e88341e4eac43c16c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.18

## 3.0.5

### Patch Changes

- [#372](https://github.com/sanity-io/plugins/pull/372) [`8679112`](https://github.com/sanity-io/plugins/commit/86791123911b0f5fa1f9149b81bd7c588a03b51f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.15

- [#386](https://github.com/sanity-io/plugins/pull/386) [`1068eb4`](https://github.com/sanity-io/plugins/commit/1068eb4cae68ebd60265a4ed1c06dcbd7092c441) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.16

## 3.0.4

### Patch Changes

- [#346](https://github.com/sanity-io/plugins/pull/346) [`f19369f`](https://github.com/sanity-io/plugins/commit/f19369f8773742b52e1f345f69b3695725450321) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.14

## 3.0.3

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 3.0.2

### Patch Changes

- [#330](https://github.com/sanity-io/plugins/pull/330) [`a796d04`](https://github.com/sanity-io/plugins/commit/a796d04ab5c4b2eb4dbae8ac34f584e98429b6a1) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency sanity-plugin-utils to ^1.8.0

## 3.0.1

### Patch Changes

- [`764cf28`](https://github.com/sanity-io/plugins/commit/764cf281176986d009e7ec8d32e5fa050ca20edb) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-compiler-runtime` dep

## 3.0.0

### Major Changes

- [`20c43ac`](https://github.com/sanity-io/plugins/commit/20c43ac07e632ce5d75fd8bd9a47938e377b476b) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio V5

## 2.1.5

### Patch Changes

- [`e921d32`](https://github.com/sanity-io/plugins/commit/e921d32eefa7c3bd9bc4c00cb083284812bcaa78) Thanks [@stipsan](https://github.com/stipsan)! - `key` should always be first

## 2.1.4

### Patch Changes

- [#255](https://github.com/sanity-io/plugins/pull/255) [`b141f15`](https://github.com/sanity-io/plugins/commit/b141f155fc69565e83361550d7089c99249a8841) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency motion to ^12.23.26

## 2.1.3

### Patch Changes

- [#223](https://github.com/sanity-io/plugins/pull/223) [`1a8541c`](https://github.com/sanity-io/plugins/commit/1a8541c432ed40c719118c30fffc657154091d3f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.13

- [`11ecb81`](https://github.com/sanity-io/plugins/commit/11ecb81d91b40d95e6174ba5204f49c6e6f0ef9c) Thanks [@stipsan](https://github.com/stipsan)! - Fixes a crash caused by an infinite rerender loop after updating to `@tanstack/react-virutal@^3.13.13`

## 2.1.2

### Patch Changes

- [`7074855`](https://github.com/sanity-io/plugins/commit/7074855ecf139da7d7952963a12589a8f464bd0f) Thanks [@stipsan](https://github.com/stipsan)! - Fix linter issues

## 2.1.1

### Patch Changes

- [`69a8d2f`](https://github.com/sanity-io/plugins/commit/69a8d2f8ce1e8f5b342e7066dbc79a20b6687abe) Thanks [@stipsan](https://github.com/stipsan)! - Declare support for Studio v5

## 2.1.0

### Minor Changes

- [#221](https://github.com/sanity-io/plugins/pull/221) [`7ffc9b3`](https://github.com/sanity-io/plugins/commit/7ffc9b3a215031dff2e64b02c67254498b045cfd) Thanks [@stipsan](https://github.com/stipsan)! - Add `defineStates` export

- [#221](https://github.com/sanity-io/plugins/pull/221) [`7ffc9b3`](https://github.com/sanity-io/plugins/commit/7ffc9b3a215031dff2e64b02c67254498b045cfd) Thanks [@stipsan](https://github.com/stipsan)! - Refactor `badges` and `actions` to support compilation and linting with React Compiler and oxlint

### Patch Changes

- [#206](https://github.com/sanity-io/plugins/pull/206) [`130329f`](https://github.com/sanity-io/plugins/commit/130329f0930529062b29156df02c71ec9bf4f907) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @hello-pangea/dnd to v18

- [#221](https://github.com/sanity-io/plugins/pull/221) [`7ffc9b3`](https://github.com/sanity-io/plugins/commit/7ffc9b3a215031dff2e64b02c67254498b045cfd) Thanks [@stipsan](https://github.com/stipsan)! - Improve the `styled-components` output

## 2.0.2

### Patch Changes

- [#201](https://github.com/sanity-io/plugins/pull/201) [`506ca62`](https://github.com/sanity-io/plugins/commit/506ca626e00a07446446552039d2fbfdd5812128) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @tanstack/react-virtual to ^3.13.12

- [#203](https://github.com/sanity-io/plugins/pull/203) [`591a0cd`](https://github.com/sanity-io/plugins/commit/591a0cd8229c5c5d896b68cea5a7a4c8a35ff62c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency react-fast-compare to ^3.2.2

- [#204](https://github.com/sanity-io/plugins/pull/204) [`261e8ec`](https://github.com/sanity-io/plugins/commit/261e8eca1d5c71e4b570f3bbf46129e8e22c29f5) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency sanity-plugin-utils to ^1.7.0

- [#205](https://github.com/sanity-io/plugins/pull/205) [`bc6153d`](https://github.com/sanity-io/plugins/commit/bc6153d8f5fc69db8e5c0f59e741148fec04ba1f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @hello-pangea/dnd to v17

- [#207](https://github.com/sanity-io/plugins/pull/207) [`04809f0`](https://github.com/sanity-io/plugins/commit/04809f05cfd8a46c0199bf25dc02d80c93d4aafd) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/ui to v3

## 2.0.1

### Patch Changes

- [#211](https://github.com/sanity-io/plugins/pull/211) [`531e591`](https://github.com/sanity-io/plugins/commit/531e5918eb3f634c7c2b5eafabfce468190fccc1) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @sanity/ui to ^2.16.22

- [`3e9b178`](https://github.com/sanity-io/plugins/commit/3e9b178f9aa984ab25861d3b1cb9382a4a67cc8f) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

- [#212](https://github.com/sanity-io/plugins/pull/212) [`59a1d32`](https://github.com/sanity-io/plugins/commit/59a1d32c1f47f15d423f695b992926f20b6883a9) Thanks [@stipsan](https://github.com/stipsan)! - Replace `framer-motion` with `motion/react`

## 2.0.0

### Major Changes

- [#198](https://github.com/sanity-io/plugins/pull/198) [`688a528`](https://github.com/sanity-io/plugins/commit/688a5282864137a8588c5fa6a811698b13ccd225) Thanks [@stipsan](https://github.com/stipsan)! - Require Sanity Studio v4 and later, enable React Compiler

### Patch Changes

- [#200](https://github.com/sanity-io/plugins/pull/200) [`3b75dfe`](https://github.com/sanity-io/plugins/commit/3b75dfe54dca322b687bbb9ed2e41ba13d803d8e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @hello-pangea/dnd to ^16.6.0

- [`e5cc409`](https://github.com/sanity-io/plugins/commit/e5cc4096466283146dbecd355f59955aca1dc4ba) Thanks [@stipsan](https://github.com/stipsan)! - Remove `groq` dependency

## [1.0.6](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.5...v1.0.6) (2025-11-26)

### Bug Fixes

- added missing toast call for in-pane "complete workflow" document action ([#65](https://github.com/sanity-io/sanity-plugin-workflow/issues/65)) ([168eed7](https://github.com/sanity-io/sanity-plugin-workflow/commit/168eed74d587ad954455fab6036b2de9a284b5e1))

## [1.0.5](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.4...v1.0.5) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 peer dep ranges ([9022071](https://github.com/sanity-io/sanity-plugin-workflow/commit/902207143b3e6455bbfe88186e6717d9132cc2a9))

## [1.0.4](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.3...v1.0.4) (2024-03-14)

### Bug Fixes

- update styled-component dependencies ([23b373d](https://github.com/sanity-io/sanity-plugin-workflow/commit/23b373d86e9ab226c2b1d0d22c2b6669c0c697ad))

## [1.0.3](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.2...v1.0.3) (2024-01-25)

### Bug Fixes

- ui tweaks ([6e0f099](https://github.com/sanity-io/sanity-plugin-workflow/commit/6e0f099ad990d5ad285aba5d29a732e5b260ca98))
- update dependencies ([8a000f2](https://github.com/sanity-io/sanity-plugin-workflow/commit/8a000f21cdcd71b75431d892b4198e5e320cb672))

## [1.0.2](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.1...v1.0.2) (2023-12-20)

### Bug Fixes

- workflow document query performance ([ff4a0ab](https://github.com/sanity-io/sanity-plugin-workflow/commit/ff4a0abd7e42708dc95bf153bdbad5f231d5ddb4))

## [1.0.1](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0...v1.0.1) (2023-06-13)

### Bug Fixes

- new order for empty state lists ([529128e](https://github.com/sanity-io/sanity-plugin-workflow/commit/529128e397497459522837d72983bdc86856d514))
- update utils plugin ([02fe24b](https://github.com/sanity-io/sanity-plugin-workflow/commit/02fe24b9c1579b18e0a86bf79ea7c4c9b79cdcc3))

## 1.0.0 (2023-05-19)

### Features

- add lexorank ordering ([39bdd94](https://github.com/sanity-io/sanity-plugin-workflow/commit/39bdd944552097a3b31782e23b0553a9ab31bb5a))
- add orphan metadata removal ([9e3adb0](https://github.com/sanity-io/sanity-plugin-workflow/commit/9e3adb09f9088299362b7a3f8594e7089d2ae193))
- add schema and user filters ([8b8ec09](https://github.com/sanity-io/sanity-plugin-workflow/commit/8b8ec09131afa98c9b487fcc8c687e94efb743a7))
- add searchable user filter ([6d39404](https://github.com/sanity-io/sanity-plugin-workflow/commit/6d3940495ff40e70c952daf3f680a773e2606970))
- better UI feedback for workflow states ([ea76c4d](https://github.com/sanity-io/sanity-plugin-workflow/commit/ea76c4d0a3265663fc77a3d4eea686963d77a3ae))
- change to opt-in model for workflows ([d16ca8f](https://github.com/sanity-io/sanity-plugin-workflow/commit/d16ca8f1a5c5b6f28b575731670746637ba7c47f))
- explainer text on 'complete' button ([b0bb891](https://github.com/sanity-io/sanity-plugin-workflow/commit/b0bb89174be09fd91b9ec829a3ecdb2516f9f603))
- first beta version ([3c8874c](https://github.com/sanity-io/sanity-plugin-workflow/commit/3c8874c6b93c23a9cf789fb78dcb4e2008d1db1b))
- hide schema filters if there is only one ([f19923a](https://github.com/sanity-io/sanity-plugin-workflow/commit/f19923ab0ca4c5997a9fea678880ba4eed72bf36))
- improve document actions for all states ([95458b7](https://github.com/sanity-io/sanity-plugin-workflow/commit/95458b7dcbf86894cb2620b7c7f1df9023597fb0))
- move document form listeners to context ([4c58042](https://github.com/sanity-io/sanity-plugin-workflow/commit/4c58042d5e13fb7280d0fb4d79d99f685973a25f))
- prevent dragging until patch is completed ([c71b768](https://github.com/sanity-io/sanity-plugin-workflow/commit/c71b76841c6ca553081bdbea905d5e60de1b068e))
- re-add user assignment action ([d05d1c9](https://github.com/sanity-io/sanity-plugin-workflow/commit/d05d1c902f2842138cbb76c944491b3f70ebbe1b))
- requireValidation option for performance ([f676dc9](https://github.com/sanity-io/sanity-plugin-workflow/commit/f676dc9f85d92c7ca7e17de50b48f3a97482bf74))
- type hinting for transitions ([1a41292](https://github.com/sanity-io/sanity-plugin-workflow/commit/1a41292c928005eea93d40e3acbabae45001b196))
- update state example ([059bd90](https://github.com/sanity-io/sanity-plugin-workflow/commit/059bd903a622c8f775ea52f46f389a62eb573ff9))
- user role awareness ([d5cdc97](https://github.com/sanity-io/sanity-plugin-workflow/commit/d5cdc976ef3b011f9fdc65753b48e3750e485476))
- virtualised lists ([9c8d1bd](https://github.com/sanity-io/sanity-plugin-workflow/commit/9c8d1bd10022cdd933b4c1fba88b3580e2e7e132))

### Bug Fixes

- add document count and increase overscan ([14bff13](https://github.com/sanity-io/sanity-plugin-workflow/commit/14bff1322f78de4b0b1f91c3ec8a5e7146722064))
- better user handling and document operations ([d2efd8a](https://github.com/sanity-io/sanity-plugin-workflow/commit/d2efd8a15baea09932c0d10f65069a5f65c36e9e))
- default preview and better virtualization ([e065d51](https://github.com/sanity-io/sanity-plugin-workflow/commit/e065d51d17b95ce50d2f45790023173242a52c1c))
- document actions logic ([986cee6](https://github.com/sanity-io/sanity-plugin-workflow/commit/986cee6d0f12b2b7e7e076fe44bca789277f5f8e))
- double-operation and add status icons ([238ae58](https://github.com/sanity-io/sanity-plugin-workflow/commit/238ae5871b5d5313b10ad5a92e3ca34325f862fb))
- linting ([374772f](https://github.com/sanity-io/sanity-plugin-workflow/commit/374772f542c03b3a8e8f5654b2c37a09efeea2ff))
- more predictable orderRank generation ([05ccd4b](https://github.com/sanity-io/sanity-plugin-workflow/commit/05ccd4bea5ef031b380c3f1d0a1dab9b595ee0fc))
- more robust 'order reset' ([45b609f](https://github.com/sanity-io/sanity-plugin-workflow/commit/45b609ffabc48929eb118c9bec94f9daa9634126))
- ordering error bug ([90a331a](https://github.com/sanity-io/sanity-plugin-workflow/commit/90a331a580c5f40a0aa9b7bfa4868ba0393a3ccb))
- prevent crash from unassigned document ([f117985](https://github.com/sanity-io/sanity-plugin-workflow/commit/f11798550c82c04b84aa92a50766d9dc369907cd))
- prevent crash when no users are assigned ([6b85464](https://github.com/sanity-io/sanity-plugin-workflow/commit/6b85464e55a875f7a91249d74edb667b626562c5))
- remove 'operation' from State configs ([fea853a](https://github.com/sanity-io/sanity-plugin-workflow/commit/fea853aa9719e4985c50657e21ebb5147e24a2be))
- remove ifRevisionId restriction on patches ([0fa24b5](https://github.com/sanity-io/sanity-plugin-workflow/commit/0fa24b52b82d50486bd5e008f478ff076865ccbe))
- remove yarn lock ([c2134b3](https://github.com/sanity-io/sanity-plugin-workflow/commit/c2134b3bc031546ac85c0d9d20f4cfedb8863c48))
- satisfy plugin-kit ([67c2429](https://github.com/sanity-io/sanity-plugin-workflow/commit/67c2429335b736c8e3a9a044bdfe14fbabe6473a))
- unique ordering ([731d012](https://github.com/sanity-io/sanity-plugin-workflow/commit/731d0122ad68b8f90541bd306dbde74dc6fe7ced))
- update plugin-utils ([7c7c63c](https://github.com/sanity-io/sanity-plugin-workflow/commit/7c7c63ced4669ced90c9712bbeff0343859ba6fb))
- update types for new plugin-utils ([063e86e](https://github.com/sanity-io/sanity-plugin-workflow/commit/063e86ec03d8d3f64b58fc70cc30a08dff46b8e6))
- update ui ([a692fda](https://github.com/sanity-io/sanity-plugin-workflow/commit/a692fdac6d734c87d25d39a2a89ce1fd71af6870))

## [1.0.0-beta.13](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.12...v1.0.0-beta.13) (2023-05-04)

### Bug Fixes

- update plugin-utils ([7c7c63c](https://github.com/sanity-io/sanity-plugin-workflow/commit/7c7c63ced4669ced90c9712bbeff0343859ba6fb))
- update types for new plugin-utils ([063e86e](https://github.com/sanity-io/sanity-plugin-workflow/commit/063e86ec03d8d3f64b58fc70cc30a08dff46b8e6))

## [1.0.0-beta.12](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.11...v1.0.0-beta.12) (2023-05-03)

### Bug Fixes

- prevent crash when no users are assigned ([6b85464](https://github.com/sanity-io/sanity-plugin-workflow/commit/6b85464e55a875f7a91249d74edb667b626562c5))

## [1.0.0-beta.11](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.10...v1.0.0-beta.11) (2023-05-03)

### Bug Fixes

- prevent crash from unassigned document ([f117985](https://github.com/sanity-io/sanity-plugin-workflow/commit/f11798550c82c04b84aa92a50766d9dc369907cd))

## [1.0.0-beta.10](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.9...v1.0.0-beta.10) (2023-05-03)

### Features

- move document form listeners to context ([4c58042](https://github.com/sanity-io/sanity-plugin-workflow/commit/4c58042d5e13fb7280d0fb4d79d99f685973a25f))

## [1.0.0-beta.9](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.8...v1.0.0-beta.9) (2023-04-27)

### Bug Fixes

- default preview and better virtualization ([e065d51](https://github.com/sanity-io/sanity-plugin-workflow/commit/e065d51d17b95ce50d2f45790023173242a52c1c))

## [1.0.0-beta.8](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.7...v1.0.0-beta.8) (2023-04-12)

### Bug Fixes

- more robust 'order reset' ([45b609f](https://github.com/sanity-io/sanity-plugin-workflow/commit/45b609ffabc48929eb118c9bec94f9daa9634126))
- update ui ([a692fda](https://github.com/sanity-io/sanity-plugin-workflow/commit/a692fdac6d734c87d25d39a2a89ce1fd71af6870))

## [1.0.0-beta.7](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.6...v1.0.0-beta.7) (2023-04-05)

### Features

- explainer text on 'complete' button ([b0bb891](https://github.com/sanity-io/sanity-plugin-workflow/commit/b0bb89174be09fd91b9ec829a3ecdb2516f9f603))
- hide schema filters if there is only one ([f19923a](https://github.com/sanity-io/sanity-plugin-workflow/commit/f19923ab0ca4c5997a9fea678880ba4eed72bf36))
- prevent dragging until patch is completed ([c71b768](https://github.com/sanity-io/sanity-plugin-workflow/commit/c71b76841c6ca553081bdbea905d5e60de1b068e))

### Bug Fixes

- more predictable orderRank generation ([05ccd4b](https://github.com/sanity-io/sanity-plugin-workflow/commit/05ccd4bea5ef031b380c3f1d0a1dab9b595ee0fc))
- unique ordering ([731d012](https://github.com/sanity-io/sanity-plugin-workflow/commit/731d0122ad68b8f90541bd306dbde74dc6fe7ced))

## [1.0.0-beta.6](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.5...v1.0.0-beta.6) (2023-04-04)

### Bug Fixes

- add document count and increase overscan ([14bff13](https://github.com/sanity-io/sanity-plugin-workflow/commit/14bff1322f78de4b0b1f91c3ec8a5e7146722064))
- remove ifRevisionId restriction on patches ([0fa24b5](https://github.com/sanity-io/sanity-plugin-workflow/commit/0fa24b52b82d50486bd5e008f478ff076865ccbe))

## [1.0.0-beta.5](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.4...v1.0.0-beta.5) (2023-03-29)

### Features

- requireValidation option for performance ([f676dc9](https://github.com/sanity-io/sanity-plugin-workflow/commit/f676dc9f85d92c7ca7e17de50b48f3a97482bf74))

### Bug Fixes

- ordering error bug ([90a331a](https://github.com/sanity-io/sanity-plugin-workflow/commit/90a331a580c5f40a0aa9b7bfa4868ba0393a3ccb))

## [1.0.0-beta.4](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.3...v1.0.0-beta.4) (2023-03-21)

### Features

- add orphan metadata removal ([9e3adb0](https://github.com/sanity-io/sanity-plugin-workflow/commit/9e3adb09f9088299362b7a3f8594e7089d2ae193))
- virtualised lists ([9c8d1bd](https://github.com/sanity-io/sanity-plugin-workflow/commit/9c8d1bd10022cdd933b4c1fba88b3580e2e7e132))

## [1.0.0-beta.3](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.2...v1.0.0-beta.3) (2023-03-20)

### Features

- add lexorank ordering ([39bdd94](https://github.com/sanity-io/sanity-plugin-workflow/commit/39bdd944552097a3b31782e23b0553a9ab31bb5a))
- add searchable user filter ([6d39404](https://github.com/sanity-io/sanity-plugin-workflow/commit/6d3940495ff40e70c952daf3f680a773e2606970))

### Bug Fixes

- document actions logic ([986cee6](https://github.com/sanity-io/sanity-plugin-workflow/commit/986cee6d0f12b2b7e7e076fe44bca789277f5f8e))
- remove yarn lock ([c2134b3](https://github.com/sanity-io/sanity-plugin-workflow/commit/c2134b3bc031546ac85c0d9d20f4cfedb8863c48))

## [1.0.0-beta.2](https://github.com/sanity-io/sanity-plugin-workflow/compare/v1.0.0-beta.1...v1.0.0-beta.2) (2023-02-24)

### Features

- add schema and user filters ([8b8ec09](https://github.com/sanity-io/sanity-plugin-workflow/commit/8b8ec09131afa98c9b487fcc8c687e94efb743a7))
- better UI feedback for workflow states ([ea76c4d](https://github.com/sanity-io/sanity-plugin-workflow/commit/ea76c4d0a3265663fc77a3d4eea686963d77a3ae))
- change to opt-in model for workflows ([d16ca8f](https://github.com/sanity-io/sanity-plugin-workflow/commit/d16ca8f1a5c5b6f28b575731670746637ba7c47f))
- improve document actions for all states ([95458b7](https://github.com/sanity-io/sanity-plugin-workflow/commit/95458b7dcbf86894cb2620b7c7f1df9023597fb0))
- re-add user assignment action ([d05d1c9](https://github.com/sanity-io/sanity-plugin-workflow/commit/d05d1c902f2842138cbb76c944491b3f70ebbe1b))
- type hinting for transitions ([1a41292](https://github.com/sanity-io/sanity-plugin-workflow/commit/1a41292c928005eea93d40e3acbabae45001b196))
- update state example ([059bd90](https://github.com/sanity-io/sanity-plugin-workflow/commit/059bd903a622c8f775ea52f46f389a62eb573ff9))
- user role awareness ([d5cdc97](https://github.com/sanity-io/sanity-plugin-workflow/commit/d5cdc976ef3b011f9fdc65753b48e3750e485476))

### Bug Fixes

- better user handling and document operations ([d2efd8a](https://github.com/sanity-io/sanity-plugin-workflow/commit/d2efd8a15baea09932c0d10f65069a5f65c36e9e))
- double-operation and add status icons ([238ae58](https://github.com/sanity-io/sanity-plugin-workflow/commit/238ae5871b5d5313b10ad5a92e3ca34325f862fb))
- linting ([374772f](https://github.com/sanity-io/sanity-plugin-workflow/commit/374772f542c03b3a8e8f5654b2c37a09efeea2ff))
- remove 'operation' from State configs ([fea853a](https://github.com/sanity-io/sanity-plugin-workflow/commit/fea853aa9719e4985c50657e21ebb5147e24a2be))
- satisfy plugin-kit ([67c2429](https://github.com/sanity-io/sanity-plugin-workflow/commit/67c2429335b736c8e3a9a044bdfe14fbabe6473a))

## 1.0.0-beta.1 (2022-12-16)

### Features

- first beta version ([3c8874c](https://github.com/sanity-io/sanity-plugin-workflow/commit/3c8874c6b93c23a9cf789fb78dcb4e2008d1db1b))
