# @sanity/code-input

## 8.0.5

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update `@uiw/react-codemirror` to `^4.25.18`

- [#2634](https://github.com/sanity-io/plugins/pull/2634) [`b4aa62a`](https://github.com/sanity-io/plugins/commit/b4aa62afefa4019048fecfb01ab707e3a551c686) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @uiw/codemirror-themes to ^4.25.18

- [#2656](https://github.com/sanity-io/plugins/pull/2656) [`4ee2274`](https://github.com/sanity-io/plugins/commit/4ee2274208c7539b6123a9fe36ac8e3bb7d2a72a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update dependencies.

## 8.0.4

### Patch Changes

- [#2632](https://github.com/sanity-io/plugins/pull/2632) [`08f6d1a`](https://github.com/sanity-io/plugins/commit/08f6d1af2aab4c9850c5b6f0bc3106ad528a0f9a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update codemirror

## 8.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 8.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 8.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 8.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 7.3.18

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The code input now loads on demand with its own loading state, so the Studio form internals it uses are no longer loaded with the schema.

## 7.3.17

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 7.3.16

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 7.3.15

### Patch Changes

- [#2156](https://github.com/sanity-io/plugins/pull/2156) [`8bd46d3`](https://github.com/sanity-io/plugins/commit/8bd46d3c976b573f34897cef969f4a03d1adda82) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @lezer/highlight to ^1.2.5

## 7.3.14

### Patch Changes

- [#2133](https://github.com/sanity-io/plugins/pull/2133) [`21924a4`](https://github.com/sanity-io/plugins/commit/21924a49233da6328c6889793e98227a325862f5) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Highlighted lines now move with their code when lines are added or removed above them, instead of staying on the same line numbers. Highlights also no longer disappear when the code is changed elsewhere, for example by a collaborator, right after you typed in the editor

- [#2090](https://github.com/sanity-io/plugins/pull/2090) [`1497570`](https://github.com/sanity-io/plugins/commit/14975700406d6bfd80ce0203751a538604b84606) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Save the language shown in the code input when the code is edited. A configured `options.language`, or plain text when nothing is stored yet, is written onto the document instead of only appearing in the editor. A language that is already stored is left unchanged.

## 7.3.13

### Patch Changes

- [#2105](https://github.com/sanity-io/plugins/pull/2105) [`b0dcc1d`](https://github.com/sanity-io/plugins/commit/b0dcc1d5d37e36c484d5587da0d5aad445a1736b) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix inline code previews overflowing the surrounding text in portable text. The inline label shows the first line of code, capped at 20 characters, and falls back to the language or UNKNOWN when that line is empty.

## 7.3.12

### Patch Changes

- [#2155](https://github.com/sanity-io/plugins/pull/2155) [`9be69f3`](https://github.com/sanity-io/plugins/commit/9be69f372b0ad6bce6a2895660c2b29c53955b24) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update codemirror

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 7.3.11

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 7.3.10

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 7.3.9

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 7.3.8

### Patch Changes

- [#1949](https://github.com/sanity-io/plugins/pull/1949) [`d692a15`](https://github.com/sanity-io/plugins/commit/d692a1577f9bb5d2f589e700fca209dd35198aa6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @codemirror/view to ^6.43.9

## 7.3.7

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 7.3.6

### Patch Changes

- [#1931](https://github.com/sanity-io/plugins/pull/1931) [`7cf002d`](https://github.com/sanity-io/plugins/commit/7cf002db99c9d8d1db004f7d794dc1aa48270817) Thanks [@simongowing1](https://github.com/simongowing1)! - Forward the `readOnly` prop from `CodeMirrorProxy` to `CodeMirror` so code fields stay non-editable when Studio marks them as read-only.

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

## 7.3.5

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update CodeMirror packages and @sanity/ui to ^4.0.1

## 7.3.4

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 7.3.3

### Patch Changes

- [#1697](https://github.com/sanity-io/plugins/pull/1697) [`d82235e`](https://github.com/sanity-io/plugins/commit/d82235ee29efbdffa8bffa2a76c147ccbb4e30e6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Remove an unused internal type re-export to satisfy knip checks.

## 7.3.2

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 7.3.1

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 7.3.0

### Minor Changes

- [#1600](https://github.com/sanity-io/plugins/pull/1600) [`9734bff`](https://github.com/sanity-io/plugins/commit/9734bff266ab10c621356726a53496dde892e35e) Thanks [@GabeStah](https://github.com/GabeStah)! - Export `SUPPORTED_LANGUAGES` and `LANGUAGE_ALIASES` from the package root. Downstream tooling that maps external language tokens (markdown fence infostrings, import pipelines) onto `code` field values can now consume the canonical list the Language selector offers instead of vendoring a copy that drifts.

## 7.2.10

### Patch Changes

- [#1610](https://github.com/sanity-io/plugins/pull/1610) [`6283900`](https://github.com/sanity-io/plugins/commit/62839006741bff85dc29a7b06302737d8532b597) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @codemirror/lang-markdown to ^6.5.1

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 7.2.9

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 7.2.8

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 7.2.7

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- [#1539](https://github.com/sanity-io/plugins/pull/1539) [`8509905`](https://github.com/sanity-io/plugins/commit/8509905b951f8fd7e8db596bbbf581a104e5af66) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @uiw/codemirror-themes to ^4.25.11

- [#1540](https://github.com/sanity-io/plugins/pull/1540) [`724f04e`](https://github.com/sanity-io/plugins/commit/724f04ec832f7630f60da527a46ef51ba477afc0) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @uiw/react-codemirror to ^4.25.11

## 7.2.6

### Patch Changes

- [#1500](https://github.com/sanity-io/plugins/pull/1500) [`43295a7`](https://github.com/sanity-io/plugins/commit/43295a7079404e2644ac5f7fda08af640adc267c) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update codemirror

## 7.2.5

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 7.2.4

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 7.2.3

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 7.2.2

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 7.2.1

### Patch Changes

- [#1363](https://github.com/sanity-io/plugins/pull/1363) [`f9acf7c`](https://github.com/sanity-io/plugins/commit/f9acf7c0599e63feb30509f7d42ff941a01e2d35) Thanks [@stipsan](https://github.com/stipsan)! - Replace `React.forwardRef` with the React 19 ref-as-prop pattern (internal refactor, no API change)

## 7.2.0

### Minor Changes

- [#1433](https://github.com/sanity-io/plugins/pull/1433) [`1ca8564`](https://github.com/sanity-io/plugins/commit/1ca856491510ac664dc0ee2e08b2e547ed80f8a0) Thanks [@nuotsu](https://github.com/nuotsu)! - Add an "Expand editor" button that expands the code editor to fill the document pane. Use the new `disableFullscreen` field option to hide it.

### Patch Changes

- [#1435](https://github.com/sanity-io/plugins/pull/1435) [`bb76347`](https://github.com/sanity-io/plugins/commit/bb763477a929032c3d5497c37163a385bfb464b6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update codemirror

## 7.1.6

### Patch Changes

- [`a1aca4c`](https://github.com/sanity-io/plugins/commit/a1aca4cf86dacafdfce449465181253af6a550d3) Thanks [@stipsan](https://github.com/stipsan)! - Stop publishing the `assets` directory to npm and reference README images via absolute GitHub URLs

## 7.1.5

### Patch Changes

- [#1303](https://github.com/sanity-io/plugins/pull/1303) [`b152773`](https://github.com/sanity-io/plugins/commit/b152773faf4817ee1a94334d5d324511409f07f4) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/lezer-groq to ^1.0.4

- [#1306](https://github.com/sanity-io/plugins/pull/1306) [`0076839`](https://github.com/sanity-io/plugins/commit/00768391cd2fc8c21e0ede2a3c1cebe158438817) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @uiw/codemirror-themes to ^4.25.10

- [#1307](https://github.com/sanity-io/plugins/pull/1307) [`915488a`](https://github.com/sanity-io/plugins/commit/915488a8c978899c697792e16a67c51696f9276f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @uiw/react-codemirror to ^4.25.10

## 7.1.4

### Patch Changes

- [#1201](https://github.com/sanity-io/plugins/pull/1201) [`557c209`](https://github.com/sanity-io/plugins/commit/557c2090126e26e141d5334298150d785b175fb7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update CodeMirror to ^6.43.1

## 7.1.3

### Patch Changes

- [#980](https://github.com/sanity-io/plugins/pull/980) [`98d148e`](https://github.com/sanity-io/plugins/commit/98d148e00ef679b422e1effe7fc53dfce9cb046c) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/pkg-utils` to pick up a DTS generation bug fix.

## 7.1.2

### Patch Changes

- [#903](https://github.com/sanity-io/plugins/pull/903) [`2f03c8d`](https://github.com/sanity-io/plugins/commit/2f03c8d98039c29b9d4fd9bc6cd7c09c909c8cc4) Thanks [@bjoerge](https://github.com/bjoerge)! - Widen `sanity` peer-dependency range to `^5 || ^6.0.0-0` to support Sanity Studio v6 (including v6 pre-releases).

## 7.1.1

### Patch Changes

- [#890](https://github.com/sanity-io/plugins/pull/890) [`093c646`](https://github.com/sanity-io/plugins/commit/093c6460aed6be649fe5bdaee510071f9122b746) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

- [#869](https://github.com/sanity-io/plugins/pull/869) [`2a3f19d`](https://github.com/sanity-io/plugins/commit/2a3f19d835dbc75e79cce2a0ccd72b3c561170dd) Thanks [@renovate](https://github.com/apps/renovate)! - Replace deprecated `space` prop with `gap` to address @sanity/ui v3.2.0 deprecation warnings

## 7.1.0

### Minor Changes

- [#798](https://github.com/sanity-io/plugins/pull/798) [`ad6ff98`](https://github.com/sanity-io/plugins/commit/ad6ff98bc1e079332bacdf7265b455f9a8f8583e) Thanks [@rexxars](https://github.com/rexxars)! - Use dedicated GROQ grammar for syntax highlighting instead of falling back to JavaScript

## 7.0.12

### Patch Changes

- [#739](https://github.com/sanity-io/plugins/pull/739) [`adb1e41`](https://github.com/sanity-io/plugins/commit/adb1e41a7306adcc619c0325591ac02433afd20f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

- [#742](https://github.com/sanity-io/plugins/pull/742) [`fcbeb10`](https://github.com/sanity-io/plugins/commit/fcbeb10c2f8fbcfd384591aa2f6d13b8b7a25e41) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/codemirror-themes to ^4.25.8

- [#743](https://github.com/sanity-io/plugins/pull/743) [`19a6b2b`](https://github.com/sanity-io/plugins/commit/19a6b2b1ec9655d68544ddf6130b92da51856a74) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/react-codemirror to ^4.25.8

## 7.0.11

### Patch Changes

- [#677](https://github.com/sanity-io/plugins/pull/677) [`1f8fe29`](https://github.com/sanity-io/plugins/commit/1f8fe2964767506dc85a1e44baf7eedbe6023ab2) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Remove unused direct dependencies: `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/search`, and `@juggle/resize-observer` are not imported directly and are available via `@uiw/react-codemirror`.

- [#690](https://github.com/sanity-io/plugins/pull/690) [`214934e`](https://github.com/sanity-io/plugins/commit/214934ee8cb23998a9403e0a61b3f766bb7ad0b2) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/codemirror-themes to ^4.25.7

- [#691](https://github.com/sanity-io/plugins/pull/691) [`abe2af1`](https://github.com/sanity-io/plugins/commit/abe2af1426b9dc980007ab14c885efe83eef6a11) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/react-codemirror to ^4.25.7

## 7.0.10

### Patch Changes

- [#647](https://github.com/sanity-io/plugins/pull/647) [`8b48f7a`](https://github.com/sanity-io/plugins/commit/8b48f7a9bc99893bc74aa31013aeb4eabccf5285) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

## 7.0.9

### Patch Changes

- [#602](https://github.com/sanity-io/plugins/pull/602) [`5531112`](https://github.com/sanity-io/plugins/commit/55311129f92671d375dd9d29bd3efe46bffba314) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

- [#604](https://github.com/sanity-io/plugins/pull/604) [`a2c29c0`](https://github.com/sanity-io/plugins/commit/a2c29c0f88a679e154bf1d7092cdcdabecdf21cd) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/codemirror-themes to ^4.25.5

- [#605](https://github.com/sanity-io/plugins/pull/605) [`c23eef2`](https://github.com/sanity-io/plugins/commit/c23eef20f9527cfa7324d7b53fff579edb74b172) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/react-codemirror to ^4.25.5

## 7.0.8

### Patch Changes

- [#499](https://github.com/sanity-io/plugins/pull/499) [`d32dab6`](https://github.com/sanity-io/plugins/commit/d32dab69b209f7cf4cd40661af4c519086c3ce96) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @codemirror/view to ^6.39.12

## 7.0.7

### Patch Changes

- [`6397826`](https://github.com/sanity-io/plugins/commit/63978265fe5b46ea88b524a945d16fbf39d7c199) Thanks [@stipsan](https://github.com/stipsan)! - Improve build output and dts gen

## 7.0.6

### Patch Changes

- [#442](https://github.com/sanity-io/plugins/pull/442) [`53f61c6`](https://github.com/sanity-io/plugins/commit/53f61c65178501e96b611b525b61fbd2e6de3c73) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

## 7.0.5

### Patch Changes

- [#409](https://github.com/sanity-io/plugins/pull/409) [`b1f240c`](https://github.com/sanity-io/plugins/commit/b1f240c0c04dc505f39bbd95fbf86ed47545b5e0) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @codemirror/view to ^6.39.9

## 7.0.4

### Patch Changes

- [`d3978bc`](https://github.com/sanity-io/plugins/commit/d3978bc676286c86396d29e02b744474b3340bee) Thanks [@stipsan](https://github.com/stipsan)! - Update LICENSE year

## 7.0.3

### Patch Changes

- [#337](https://github.com/sanity-io/plugins/pull/337) [`f251b32`](https://github.com/sanity-io/plugins/commit/f251b32ac97a908c3eed6a4e1e4a5737acf261cc) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

- [#352](https://github.com/sanity-io/plugins/pull/352) [`eb8b77a`](https://github.com/sanity-io/plugins/commit/eb8b77af450b864332e4b9f328b929bd1086cbd4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @codemirror/view to ^6.39.8

## 7.0.2

### Patch Changes

- [`d49675d`](https://github.com/sanity-io/plugins/commit/d49675d82a9a2039de1c5bd733bbb58ff36400f3) Thanks [@stipsan](https://github.com/stipsan)! - Fix regression in dts output for `codeSchema`

## 7.0.1

### Patch Changes

- [#304](https://github.com/sanity-io/plugins/pull/304) [`9deb94d`](https://github.com/sanity-io/plugins/commit/9deb94dfac2514141a7fd047146a5428e42add93) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update CodeMirror

- [#305](https://github.com/sanity-io/plugins/pull/305) [`8513fb6`](https://github.com/sanity-io/plugins/commit/8513fb60229d48d0269c094112e0cf9ec41c795c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @lezer/highlight to ^1.2.3

- [#306](https://github.com/sanity-io/plugins/pull/306) [`8b16b28`](https://github.com/sanity-io/plugins/commit/8b16b28f71ecca22eed0271c51cfda93a78d6620) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/codemirror-themes to ^4.25.4

- [#307](https://github.com/sanity-io/plugins/pull/307) [`7eae5a5`](https://github.com/sanity-io/plugins/commit/7eae5a5c361a01a3b2307b36bac0388331334671) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): Update dependency @uiw/react-codemirror to ^4.25.4

- [`61bd460`](https://github.com/sanity-io/plugins/commit/61bd46026d73147b9f8a51a82fba186927327c4e) Thanks [@stipsan](https://github.com/stipsan)! - Improve dts output

## 7.0.0

### Major Changes

- [#297](https://github.com/sanity-io/plugins/pull/297) [`21dd2ae`](https://github.com/sanity-io/plugins/commit/21dd2ae9da8aabadacd7eed74ffa174e2b1f189a) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Port @sanity/code-input to the plugins monorepo

  This is a major release that migrates the plugin to the new monorepo structure with the following breaking changes:

  - **Requires Sanity Studio v5**: The plugin now requires Sanity Studio v5.0.0 or later
  - **Drops CommonJS support**: The plugin is now ESM-only
  - **React Compiler enabled**: The plugin now uses React Compiler for optimized performance
  - **Updated peer dependencies**: React 19.2+ and styled-components 6.1+ are now required

## 6.0.4

### Patch Changes

- [#127](https://github.com/sanity-io/code-input/pull/127) [`0ea744f`](https://github.com/sanity-io/code-input/commit/0ea744f23f67dfa1ecaec28772595cff85c82eeb) Thanks [@rexxars](https://github.com/rexxars)! - fix: signal compatibility with sanity@5

## 6.0.3

### Patch Changes

- [#93](https://github.com/sanity-io/code-input/pull/93) [`b0fcf3b`](https://github.com/sanity-io/code-input/commit/b0fcf3b7c6c30c7157bc0603a92d9524bcdd38b0) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update codemirror dependencies

## 6.0.2

### Patch Changes

- [#118](https://github.com/sanity-io/code-input/pull/118) [`e33ceda`](https://github.com/sanity-io/code-input/commit/e33ceda4e576ef9be69e8372cf662e6c098fc4b8) Thanks [@stipsan](https://github.com/stipsan)! - Replace `import styled from 'styled-components'` with `import {styled} from 'styled-components'`

### Bug Fixes

- allow v20 in node engines ([0d176e1](https://github.com/sanity-io/code-input/commit/0d176e13f9b63ba9488f92bf40295d17c1227b80))

## [6.0.0](https://github.com/sanity-io/code-input/compare/v5.2.1...v6.0.0) (2025-08-08)

### ⚠ BREAKING CHANGES

- **deps:** update dependency @sanity/ui to v3

### Bug Fixes

- **deps:** update dependency @sanity/ui to v3 ([1b1a619](https://github.com/sanity-io/code-input/commit/1b1a619b2edd3d5fc7ed400208a3bec084982f4a))

## [5.2.1](https://github.com/sanity-io/code-input/compare/v5.2.0...v5.2.1) (2025-08-08)

### Bug Fixes

- downgrade `@sanity/ui` to v2 ([9130875](https://github.com/sanity-io/code-input/commit/91308755beecadef82dfe303293b9707cfd58e86))

## [5.2.0](https://github.com/sanity-io/code-input/compare/v5.1.3...v5.2.0) (2025-07-31)

### Features

- add sql to supported languages ([#113](https://github.com/sanity-io/code-input/issues/113)) ([f2c1a37](https://github.com/sanity-io/code-input/commit/f2c1a37abaca56577ef9548b9e9a8309385c85ed))

### Bug Fixes

- **deps:** Update dependency @sanity/ui to v3 ([#115](https://github.com/sanity-io/code-input/issues/115)) ([ad42a69](https://github.com/sanity-io/code-input/commit/ad42a69dde15b22c619be5f5c5a0b6f08591cb75))

## [5.1.3](https://github.com/sanity-io/code-input/compare/v5.1.2...v5.1.3) (2025-07-09)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#114](https://github.com/sanity-io/code-input/issues/114)) ([0efe4e7](https://github.com/sanity-io/code-input/commit/0efe4e7c6212cbbc1bf09c52fcb0e6b0e9afa61b))

## [5.1.2](https://github.com/sanity-io/code-input/compare/v5.1.1...v5.1.2) (2024-12-16)

### Bug Fixes

- warnings from styled-components on language input render ([#112](https://github.com/sanity-io/code-input/issues/112)) ([4c71607](https://github.com/sanity-io/code-input/commit/4c71607ecadd358d55c928ef6c31ae42712dfbcc))

## [5.1.1](https://github.com/sanity-io/code-input/compare/v5.1.0...v5.1.1) (2024-12-14)

### Bug Fixes

- **deps:** upgrade `@sanity/icons` to v3 ([2870c01](https://github.com/sanity-io/code-input/commit/2870c01eae2055c1658166d4c3effff9ba7daca2))

## [5.1.0](https://github.com/sanity-io/code-input/compare/v5.0.0...v5.1.0) (2024-12-14)

### Features

- support react 19, upgrade build tooling ([#111](https://github.com/sanity-io/code-input/issues/111)) ([d9d2826](https://github.com/sanity-io/code-input/commit/d9d2826f7eec60e8e3439cb22b938fc2f2d318e8))

## [5.0.0](https://github.com/sanity-io/code-input/compare/v4.1.4...v5.0.0) (2024-11-28)

### ⚠ BREAKING CHANGES

- **deps:** Update dependency @sanity/ui to v2 (#94)

### Bug Fixes

- **deps:** Update dependency @sanity/ui to v2 ([#94](https://github.com/sanity-io/code-input/issues/94)) ([7178d87](https://github.com/sanity-io/code-input/commit/7178d8737574a36407b21f44ee4feb11a48701a7))

## [4.1.4](https://github.com/sanity-io/code-input/compare/v4.1.3...v4.1.4) (2024-04-09)

### Bug Fixes

- remove incorrect autocomplete from GROQ ([#103](https://github.com/sanity-io/code-input/issues/103)) ([1f45acb](https://github.com/sanity-io/code-input/commit/1f45acb709018d273b105f870fdf5ae323d0cd38))

## [4.1.3](https://github.com/sanity-io/code-input/compare/v4.1.2...v4.1.3) (2024-02-21)

### Bug Fixes

- update dependencies ([#99](https://github.com/sanity-io/code-input/issues/99)) ([ab8634d](https://github.com/sanity-io/code-input/commit/ab8634d516b06d526528690e3e3332bad2b9d359))

## [4.1.2](https://github.com/sanity-io/code-input/compare/v4.1.1...v4.1.2) (2023-12-15)

### Bug Fixes

- **deps:** allow styled-components v6 as peer dependency ([#89](https://github.com/sanity-io/code-input/issues/89)) ([2ba3bf2](https://github.com/sanity-io/code-input/commit/2ba3bf2d8540e7e2415e08be229d030cf2b97d16))
- **deps:** update codemirror ([#52](https://github.com/sanity-io/code-input/issues/52)) ([d883481](https://github.com/sanity-io/code-input/commit/d883481c0bde01b8b27af43caac3263abcb125a3))
- **deps:** update codemirror ([#65](https://github.com/sanity-io/code-input/issues/65)) ([b866640](https://github.com/sanity-io/code-input/commit/b8666405755e582842da7995ed9929e8fc3e3571))
- **deps:** update codemirror ([#66](https://github.com/sanity-io/code-input/issues/66)) ([5d1605e](https://github.com/sanity-io/code-input/commit/5d1605e1545ad3b33a951fb471f4f70b8f46427d))
- **deps:** update dependencies (non-major) ([#32](https://github.com/sanity-io/code-input/issues/32)) ([5f2ab52](https://github.com/sanity-io/code-input/commit/5f2ab52e467aa5b7af134b49f4023b6db4b0d1a5))
- **deps:** update dependencies (non-major) to v4.20.2 ([#67](https://github.com/sanity-io/code-input/issues/67)) ([ec2dcef](https://github.com/sanity-io/code-input/commit/ec2dcef85c506fd911cea5b05274e1c78dfc6fde))
- update package description (codemirror, not ace) ([3b769e2](https://github.com/sanity-io/code-input/commit/3b769e26b3b57cc778dadb540f9007ee97a29c30))

## [4.1.1](https://github.com/sanity-io/code-input/compare/v4.1.0...v4.1.1) (2023-05-10)

### Bug Fixes

- editor should no longer crash when highlightlines are unsorted ([e2f9d98](https://github.com/sanity-io/code-input/commit/e2f9d981997c2431fb8f6ab35ffbef359862ea80))

## [4.1.0](https://github.com/sanity-io/code-input/compare/v4.0.0...v4.1.0) (2023-03-01)

### Features

- richer preview component ([5b751e9](https://github.com/sanity-io/code-input/commit/5b751e92c2079b2e69f8f9f639cdb7cd98cfa990))

## [4.0.0](https://github.com/sanity-io/code-input/compare/v3.0.1...v4.0.0) (2023-01-16)

### ⚠ BREAKING CHANGES

- api for configuring custom languages has changed. Consult the README for details.

### Features

- click line-number to highlight line ([8e5cf07](https://github.com/sanity-io/code-input/commit/8e5cf072bd70a8a6526daf55423ba040eef40d43))
- replaced AceEditor with CodeMirror as code editor ([ef4fe48](https://github.com/sanity-io/code-input/commit/ef4fe48ceab4f713873b3aeebe0b611b070ff79f))

### Bug Fixes

- **deps:** applied npx @sanity/plugin-kit inject ([9ccfe69](https://github.com/sanity-io/code-input/commit/9ccfe69ae11bc48b6fdf22d1d823a82ced561a32))
- implement sanity theming ([9566cd2](https://github.com/sanity-io/code-input/commit/9566cd2dc8d2adc5c312ee5dde0044001a401028))
- improved highlighted line color ([c151e95](https://github.com/sanity-io/code-input/commit/c151e9591ffb4abf3f7bb6bb72f558d9a951737c))
- refactored default language ([2111776](https://github.com/sanity-io/code-input/commit/2111776f91cda2a472b5d1bfaba36e2fa5f2a68e))
- render focus ring ([5fc3cc1](https://github.com/sanity-io/code-input/commit/5fc3cc14b91c524026e2ae551faa5bc735150a2c))
- wrap lines ([301640e](https://github.com/sanity-io/code-input/commit/301640e7a3614cc22dd34cdff71901521f7ea67a))

## [3.0.1](https://github.com/sanity-io/code-input/compare/v3.0.0...v3.0.1) (2022-12-06)

### Bug Fixes

- preview for portable text and arrays now works in 3.0.0+ ([f4dfd0a](https://github.com/sanity-io/code-input/commit/f4dfd0a0f34039f31c76dff750ae697eb918014f))

## [3.0.0](https://github.com/sanity-io/code-input/compare/v2.35.2...v3.0.0) (2022-11-25)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2

### Features

- initial Sanity Studio v3 release ([045dd4b](https://github.com/sanity-io/code-input/commit/045dd4bb51d7611c3eb1c72706539797c951ebfe))

### Bug Fixes

- @sanity/ui 1.0.0-beta.31 ([b4d6575](https://github.com/sanity-io/code-input/commit/b4d657556be578399375328080e1e21e641097cb))
- code-definition extension to intrinsics should work again ([c7b3c1f](https://github.com/sanity-io/code-input/commit/c7b3c1fe4c667302ec7aa7d34bc131d467156406))
- compiled for dev-preview.22 ([bb9a6a7](https://github.com/sanity-io/code-input/commit/bb9a6a774c310ff3f12e5df4db48a8522632912c))
- compiled for sanity 3.0.0-rc.0 ([46085b7](https://github.com/sanity-io/code-input/commit/46085b712754c418f599b837301b43b204e72f9c))
- compiled for sanity 3.0.0-rc.0 ([ccf2b61](https://github.com/sanity-io/code-input/commit/ccf2b619d2c08b21444de666ff2a3c5f67f9e476))
- **deps:** dev-preview.21 ([89ecdc3](https://github.com/sanity-io/code-input/commit/89ecdc316d652d6456ff677b338df1a6b35be92b))
- **deps:** pin dependencies ([#28](https://github.com/sanity-io/code-input/issues/28)) ([59d92d9](https://github.com/sanity-io/code-input/commit/59d92d9ce0a6ce0cd403c32dd9058e37e7ac87e4))
- **deps:** pkg-utils & @sanity/plugin-kit ([ba975f9](https://github.com/sanity-io/code-input/commit/ba975f9cfe1b1204757673b4fbdc0f1e824f07d7))
- **deps:** react-dom as peer ([bee9c70](https://github.com/sanity-io/code-input/commit/bee9c7042f9e62a48f22c9ad2d505e8fc3c70c12))
- **deps:** sanity ^3.0.0 (works with rc.3) ([764c10a](https://github.com/sanity-io/code-input/commit/764c10abef4ac376f7c1271a197cce1140cd7e32))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([4bef2ab](https://github.com/sanity-io/code-input/commit/4bef2ab5505144da4a286c9481c12f85c61af11c))
- **deps:** update dependency @sanity/icons to v1.3.9-beta.3 ([#30](https://github.com/sanity-io/code-input/issues/30)) ([9b49361](https://github.com/sanity-io/code-input/commit/9b493612e388dfa71dfc6be0afb5b1d7306136e3))
- **deps:** update dependency ace-builds to ^1.12.5 ([#8](https://github.com/sanity-io/code-input/issues/8)) ([ae169c7](https://github.com/sanity-io/code-input/commit/ae169c75e162322d7396132448cde942511a79d7))
- **deps:** update sanity packages to v1 (major) ([#10](https://github.com/sanity-io/code-input/issues/10)) ([260a911](https://github.com/sanity-io/code-input/commit/260a911fdf3715d5d73554488595209b1aad9e65))
- lazy load AceEditor to allow server side rendering the input ([d1d173b](https://github.com/sanity-io/code-input/commit/d1d173b01d360af69d35a8f6d0708785df439639))
- makes PreviewCode also load ace async ([#11](https://github.com/sanity-io/code-input/issues/11)) ([16eb077](https://github.com/sanity-io/code-input/commit/16eb077901266b28038142408d2e74f2c20e5aec))
- preview component now uses v3 api correctly ([280b620](https://github.com/sanity-io/code-input/commit/280b6204ac7a7863d54618be8b220ae8c6b0e718))
- preview is now dev-preview.17 compatible ([58a75d9](https://github.com/sanity-io/code-input/commit/58a75d96cf8f2b51aabea6e3f573922ee5fb7827))
- setup changelog generator ([a52df38](https://github.com/sanity-io/code-input/commit/a52df3808aa8448b43b812f4b6ed3058b1f3f9bb))
- update lockfile ([cf401bb](https://github.com/sanity-io/code-input/commit/cf401bbc18b921d2e7d780448aadcc9fc48cbe2a))
- use `@sanity/semantic-release-preset` ([fb0c785](https://github.com/sanity-io/code-input/commit/fb0c785b3d8b8e38cba16157452ea517ac23e05f))

## [3.0.0-v3-studio.15](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.14...v3.0.0-v3-studio.15) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([ba975f9](https://github.com/sanity-io/code-input/commit/ba975f9cfe1b1204757673b4fbdc0f1e824f07d7))

## [3.0.0-v3-studio.14](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.13...v3.0.0-v3-studio.14) (2022-11-04)

### Bug Fixes

- **deps:** pin dependencies ([#28](https://github.com/sanity-io/code-input/issues/28)) ([59d92d9](https://github.com/sanity-io/code-input/commit/59d92d9ce0a6ce0cd403c32dd9058e37e7ac87e4))
- **deps:** update dependency @sanity/icons to v1.3.9-beta.3 ([#30](https://github.com/sanity-io/code-input/issues/30)) ([9b49361](https://github.com/sanity-io/code-input/commit/9b493612e388dfa71dfc6be0afb5b1d7306136e3))
- **deps:** update dependency ace-builds to ^1.12.5 ([#8](https://github.com/sanity-io/code-input/issues/8)) ([ae169c7](https://github.com/sanity-io/code-input/commit/ae169c75e162322d7396132448cde942511a79d7))

## [3.0.0-v3-studio.13](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.12...v3.0.0-v3-studio.13) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([46085b7](https://github.com/sanity-io/code-input/commit/46085b712754c418f599b837301b43b204e72f9c))
- compiled for sanity 3.0.0-rc.0 ([ccf2b61](https://github.com/sanity-io/code-input/commit/ccf2b619d2c08b21444de666ff2a3c5f67f9e476))

## [3.0.0-v3-studio.12](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.11...v3.0.0-v3-studio.12) (2022-10-27)

### Bug Fixes

- @sanity/ui 1.0.0-beta.31 ([b4d6575](https://github.com/sanity-io/code-input/commit/b4d657556be578399375328080e1e21e641097cb))
- compiled for dev-preview.22 ([bb9a6a7](https://github.com/sanity-io/code-input/commit/bb9a6a774c310ff3f12e5df4db48a8522632912c))

## [3.0.0-v3-studio.11](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.10...v3.0.0-v3-studio.11) (2022-10-07)

### Bug Fixes

- code-definition extension to intrinsics should work again ([c7b3c1f](https://github.com/sanity-io/code-input/commit/c7b3c1fe4c667302ec7aa7d34bc131d467156406))

## [3.0.0-v3-studio.10](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.9...v3.0.0-v3-studio.10) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([89ecdc3](https://github.com/sanity-io/code-input/commit/89ecdc316d652d6456ff677b338df1a6b35be92b))

## [3.0.0-v3-studio.9](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.8...v3.0.0-v3-studio.9) (2022-09-15)

### Bug Fixes

- preview is now dev-preview.17 compatible ([58a75d9](https://github.com/sanity-io/code-input/commit/58a75d96cf8f2b51aabea6e3f573922ee5fb7827))

## [3.0.0-v3-studio.8](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.7...v3.0.0-v3-studio.8) (2022-09-15)

### Bug Fixes

- **deps:** react-dom as peer ([bee9c70](https://github.com/sanity-io/code-input/commit/bee9c7042f9e62a48f22c9ad2d505e8fc3c70c12))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([4bef2ab](https://github.com/sanity-io/code-input/commit/4bef2ab5505144da4a286c9481c12f85c61af11c))

# [3.0.0-v3-studio.7](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-08-17)

### Bug Fixes

- makes PreviewCode also load ace async ([#11](https://github.com/sanity-io/code-input/issues/11)) ([16eb077](https://github.com/sanity-io/code-input/commit/16eb077901266b28038142408d2e74f2c20e5aec))

# [3.0.0-v3-studio.6](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-08-17)

### Bug Fixes

- **deps:** update sanity packages to v1 (major) ([#10](https://github.com/sanity-io/code-input/issues/10)) ([260a911](https://github.com/sanity-io/code-input/commit/260a911fdf3715d5d73554488595209b1aad9e65))

# [3.0.0-v3-studio.5](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-08-17)

### Bug Fixes

- use `@sanity/semantic-release-preset` ([fb0c785](https://github.com/sanity-io/code-input/commit/fb0c785b3d8b8e38cba16157452ea517ac23e05f))

# [3.0.0-v3-studio.4](https://github.com/sanity-io/code-input/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-08-16)

### Bug Fixes

- setup changelog generator ([a52df38](https://github.com/sanity-io/code-input/commit/a52df3808aa8448b43b812f4b6ed3058b1f3f9bb))
- update lockfile ([cf401bb](https://github.com/sanity-io/code-input/commit/cf401bbc18b921d2e7d780448aadcc9fc48cbe2a))
