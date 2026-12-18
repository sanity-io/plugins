# @sanity/google-maps-input

## 7.0.3

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 7.0.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 7.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Move styling from vanilla-extract to CSS Modules. The stylesheet still ships as the `./bundle.css` export and keeps the same rules, now with content-hashed class names.

## 7.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 6.1.20

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - `GeopointInput`, `GeopointRadiusInput` and `GeopointDiff` now load their implementation on demand with their own loading state, so the Studio form and diff internals they use are no longer loaded with the plugin config.

## 6.1.19

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 6.1.18

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 6.1.17

### Patch Changes

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - Build the vanilla-extract styles with `identifiers: 'safe'`, so every release gets its own class names. The previous hash covered only the package name and file path, so a release that reordered a file's styles reused the class names of the previous release for different rules, and a page that loaded the stylesheets of both releases styled elements with the wrong rules.

## 6.1.16

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 6.1.15

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 6.1.14

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 6.1.13

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 6.1.12

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

## 6.1.11

### Patch Changes

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/ui to ^4.0.1

## 6.1.10

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 6.1.9

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 6.1.8

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 6.1.7

### Patch Changes

- [#1659](https://github.com/sanity-io/plugins/pull/1659) [`ae97408`](https://github.com/sanity-io/plugins/commit/ae974086ae9de58f2d499944509e8628f59cecab) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Stop emitting the redundant `css.ts.d.ts` file from the package output.

## 6.1.6

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 6.1.5

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 6.1.4

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - The vanilla-extract CSS bundle is now built by `@sanity/vanilla-extract-tsdown-plugin` (via `@sanity/tsdown-config` 0.14.0) instead of `@vanilla-extract/rollup-plugin`. `dist/bundle.css` is slightly smaller, the `dist/bundle.css.map` sourcemap is no longer emitted (aligned with `@tsdown/css` behavior), and the `bundle.css.js` node shim is now a comment-only no-op module instead of `export default ""`

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 6.1.3

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

## 6.1.2

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior. The extracted `bundle.css` and its conditional export are unchanged.

## 6.1.1

### Patch Changes

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 6.1.0

### Minor Changes

- [#1225](https://github.com/sanity-io/plugins/pull/1225) [`41d518e`](https://github.com/sanity-io/plugins/commit/41d518e9fbb3be5f46381e1aa7a65b1f9deea5c0) Thanks [@gustavorino](https://github.com/gustavorino)! - Add optional `saveZoom` config parameter to persist the selected zoom level on the geopoint object

## 6.0.2

### Patch Changes

- [#1417](https://github.com/sanity-io/plugins/pull/1417) [`50df1f2`](https://github.com/sanity-io/plugins/commit/50df1f287debd7069531f4dcf8f23f740c487923) Thanks [@stipsan](https://github.com/stipsan)! - Migrate internal styling from styled-components to vanilla-extract (zero-runtime CSS)

## 6.0.1

### Patch Changes

- [#1412](https://github.com/sanity-io/plugins/pull/1412) [`40aed1e`](https://github.com/sanity-io/plugins/commit/40aed1e4e9ce5ddb90fdd05d2463368d63a2e449) Thanks [@stipsan](https://github.com/stipsan)! - Fix `InvalidValueError` ("not an instance of LatLng … in property lat: not a number") thrown when opening the map editor for an empty geopoint, such as a newly added array item. Map markers, the radius circle and the map center are now only rendered once the value has finite `lat`/`lng` coordinates, and empty items show a "Set location" button instead of a broken preview.

- [#1220](https://github.com/sanity-io/plugins/pull/1220) [`b81e9cf`](https://github.com/sanity-io/plugins/commit/b81e9cfa61d3d752fbf266fd8cb362256ea4ce18) Thanks [@stipsan](https://github.com/stipsan)! - Avoid a runtime error in the `geopointRadius` list preview when a document has an incomplete location: `prepare` now guards against missing `lat`/`lng` and shows "No location set" instead of throwing on `lat.toFixed()`.

## 6.0.0

### Major Changes

- [#1219](https://github.com/sanity-io/plugins/pull/1219) [`9ffc169`](https://github.com/sanity-io/plugins/commit/9ffc1697824396925389783a2344e3f42e41970c) Thanks [@stipsan](https://github.com/stipsan)! - Modernize the map input by rebuilding it on [`@vis.gl/react-google-maps`](https://visgl.github.io/react-google-maps/), improve the key-configuration UX, and implement Review Changes diffs.

  - The map now loads via `<APIProvider>` (with `loading=async`) and uses the library's components: a default advanced marker, `StaticMap`/`createStaticMapsUrl` for the location preview, and an editable `<Circle>` for the radius.
  - Place search now uses the new `gmp-place-autocomplete` web component backed by the **Places API (New)**, replacing the legacy `google.maps.places.Autocomplete` widget — giving better autocomplete results and a nicer search UX.
  - This refactors away from deprecated Google Maps APIs, resolving the runtime console deprecation warnings for:
    - `google.maps.Marker` → `google.maps.marker.AdvancedMarkerElement`
    - `google.maps.places.Autocomplete` → `google.maps.places.PlaceAutocompleteElement`
    - loading the Maps JavaScript API without `loading=async`
  - Implemented the Review Changes diff: `geopoint` and `geopointRadius` changes now render a before/after static map preview (matching the built-in image diff) instead of raw latitude/longitude/radius field diffs. `geopointRadius` wires this automatically; for the built-in `geopoint` type, attach the exported `GeopointDiff` to your field's `components.diff`.
  - The radius preview now auto-fits the viewport so the whole circle stays within the image instead of being clipped.
  - A missing key renders a clear warning card (how to add `apiKey` to the plugin config and which Google APIs it needs); a rejected key replaces the map/preview with an actionable error card noting the key may be invalid, a demo key, or restricted, and listing the required APIs (Google Maps JavaScript API, Google Static Maps API, Google Places API (New)).
  - **Breaking:** removes the previously exported (but non-functional) `GeopointFieldDiff`, `GeopointArrayDiff`, and `GeopointRadiusFieldDiff` components (and their prop types), replaced by the single `GeopointDiff`.

## 5.0.2

### Patch Changes

- [`a1aca4c`](https://github.com/sanity-io/plugins/commit/a1aca4cf86dacafdfce449465181253af6a550d3) Thanks [@stipsan](https://github.com/stipsan)! - Stop publishing the `assets` directory to npm and reference README images via absolute GitHub URLs

## 5.0.1

### Patch Changes

- [#1301](https://github.com/sanity-io/plugins/pull/1301) [`0ae4670`](https://github.com/sanity-io/plugins/commit/0ae46700585f4b91e133f02f0ce688b604482e5f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

## 5.0.0

### Major Changes

- [#1026](https://github.com/sanity-io/plugins/pull/1026) [`62b695b`](https://github.com/sanity-io/plugins/commit/62b695b340fa33feaea8f71fbb7545bfcd48804c) Thanks [@snorrees](https://github.com/snorrees), [@bjoerge](https://github.com/bjoerge), [@rexxars](https://github.com/rexxars), [@stipsan](https://github.com/stipsan), [@SimeonGriggs](https://github.com/SimeonGriggs), [@pedrobonamin](https://github.com/pedrobonamin), [@pierrenel](https://github.com/pierrenel), [@RitaDias](https://github.com/RitaDias), [@liamb13](https://github.com/liamb13)! - Port @sanity/google-maps-input to the Sanity plugins monorepo

  This major release includes several breaking changes as part of the migration to the monorepo:

  - **React Compiler enabled**: The package is now built with React Compiler targeting React 19
  - **ESM-only**: CommonJS support has been removed. The package now ships only ESM
  - **React 19.2+ required**: Minimum React version is now 19.2 (previously ^18 || ^19)
  - **react-dom 19.2+ required**: `react-dom` is now a required peer dependency
  - **Sanity Studio v5+ required**: Minimum Sanity version is now v5 (Sanity v3 and v4 are no longer supported)
  - **Node.js 20.19+ required**: Minimum Node.js version is now 20.19 (previously >=18)

## [4.2.1](https://github.com/sanity-io/google-maps-input/compare/v4.2.0...v4.2.1) (2025-12-18)

### Bug Fixes

- **deps:** make peer dependencies include sanity 5.x ([#84](https://github.com/sanity-io/google-maps-input/issues/84)) ([d93df4b](https://github.com/sanity-io/google-maps-input/commit/d93df4bccfd0824685f9366f93e0070533f375e5))

## [4.2.0](https://github.com/sanity-io/google-maps-input/compare/v4.1.1...v4.2.0) (2025-07-31)

### Features

- adds a circle radius input ([#81](https://github.com/sanity-io/google-maps-input/issues/81)) ([f5a2209](https://github.com/sanity-io/google-maps-input/commit/f5a2209b5596612088f528d64051f37bc78b950b))

### Bug Fixes

- **deps:** Update dependency @sanity/ui to v3 ([#82](https://github.com/sanity-io/google-maps-input/issues/82)) ([38f060e](https://github.com/sanity-io/google-maps-input/commit/38f060e2c67673cade8dc01ae0b7249f4b051096))

## [4.1.1](https://github.com/sanity-io/google-maps-input/compare/v4.1.0...v4.1.1) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges + update main.yml ([#80](https://github.com/sanity-io/google-maps-input/issues/80)) ([200f8c7](https://github.com/sanity-io/google-maps-input/commit/200f8c7d3a6d1c2c245f71b680f49a3ac6c6eab0))

## [4.1.0](https://github.com/sanity-io/google-maps-input/compare/v4.0.1...v4.1.0) (2024-12-16)

### Features

- improve focus handling, open on double-click, support react 19 ([#75](https://github.com/sanity-io/google-maps-input/issues/75)) ([21541fc](https://github.com/sanity-io/google-maps-input/commit/21541fc2d273f0d983667c7be718a49f64f65a90))

## [4.0.1](https://github.com/sanity-io/google-maps-input/compare/v4.0.0...v4.0.1) (2024-04-09)

### Bug Fixes

- **deps:** use caret for styled-components peer dependency ([#70](https://github.com/sanity-io/google-maps-input/issues/70)) ([4b38112](https://github.com/sanity-io/google-maps-input/commit/4b381121d4d9a325480c1c77fabfab5fdb3e0990))

## [4.0.0](https://github.com/sanity-io/google-maps-input/compare/v3.0.2...v4.0.0) (2024-04-08)

### ⚠ BREAKING CHANGES

- **deps:** Requires sanity@>=3.19.0 installed as a peer dependency

### Bug Fixes

- **deps:** require sanity >=3.19.0 ([#69](https://github.com/sanity-io/google-maps-input/issues/69)) ([ef97355](https://github.com/sanity-io/google-maps-input/commit/ef973556c470e32a272d0aeace8c4e00954bfc00))
- **deps:** upgrade @sanity/ui and require styled-components v6 as peer dependency ([#68](https://github.com/sanity-io/google-maps-input/issues/68)) ([5cea2c9](https://github.com/sanity-io/google-maps-input/commit/5cea2c9854fa024c2f3c421bdc058216fffe7940))

## [3.0.2](https://github.com/sanity-io/google-maps-input/compare/v3.0.1...v3.0.2) (2023-10-27)

### Bug Fixes

- readme ([#56](https://github.com/sanity-io/google-maps-input/issues/56)) ([f498f06](https://github.com/sanity-io/google-maps-input/commit/f498f06195327d974dc7d9b4ddbfafed4a22fd6b))
- Update pkg-utils, plugin-kit, small UI tweaks ([#55](https://github.com/sanity-io/google-maps-input/issues/55)) ([67df7a7](https://github.com/sanity-io/google-maps-input/commit/67df7a75f72996de6fd9654b9a461aeadde4e625))

## [3.0.1](https://github.com/sanity-io/google-maps-input/compare/v3.0.0...v3.0.1) (2023-01-06)

### Bug Fixes

- **deps:** remove rxjs as dependency ([#24](https://github.com/sanity-io/google-maps-input/issues/24)) ([1aa8d20](https://github.com/sanity-io/google-maps-input/commit/1aa8d20fe88c8f9d14bb2ea77d056249ba1fa34b))

## [3.0.0](https://github.com/sanity-io/google-maps-input/compare/v2.35.2...v3.0.0) (2022-11-25)

### ⚠ BREAKING CHANGES

- this version does not work ins Sanity Studio v2

### Features

- initial Sanity Studio v3 release ([2b825ef](https://github.com/sanity-io/google-maps-input/commit/2b825efbad8b4924bd4e9e87d4f5398e3bbda83b))

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([455b81c](https://github.com/sanity-io/google-maps-input/commit/455b81cd225634290c8af95f9726cc732db42d58))
- **deps:** dev-preview.21 ([82ece5d](https://github.com/sanity-io/google-maps-input/commit/82ece5d2171a24ee086364e94f30366c14bbd74d))
- **deps:** dev-preview.22 ([c637a35](https://github.com/sanity-io/google-maps-input/commit/c637a35b2e5d545e135ccf9e6b91b4092e20ad75))
- **deps:** pkg-utils & @sanity/plugin-kit ([e1a7053](https://github.com/sanity-io/google-maps-input/commit/e1a70534bd443b15aaf1c182b281085f49892d7c))
- **deps:** sanity ^3.0.0 (works with rc.3) ([e03c9c9](https://github.com/sanity-io/google-maps-input/commit/e03c9c9f487b1a88b91cd450441a8c487bcacccd))
- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([e70074d](https://github.com/sanity-io/google-maps-input/commit/e70074d0e615e04c82e5012613cd00b1186a2216))
- **deps:** update dependencies (non-major) ([#3](https://github.com/sanity-io/google-maps-input/issues/3)) ([bc361e2](https://github.com/sanity-io/google-maps-input/commit/bc361e25aa75cc7bb0e1c2e22a944586b26b0396))
- **deps:** updated @sanity/ui ([a84ed1c](https://github.com/sanity-io/google-maps-input/commit/a84ed1ccd7f7ec6673eaf79ad5926bb483f58092))
- improve peer deps ([5c9c2fc](https://github.com/sanity-io/google-maps-input/commit/5c9c2fcf43e554fb24e3de2549468aa6b4e6360d))

## [3.0.0-v3-studio.8](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.7...v3.0.0-v3-studio.8) (2022-11-04)

### Bug Fixes

- **deps:** pkg-utils & @sanity/plugin-kit ([e1a7053](https://github.com/sanity-io/google-maps-input/commit/e1a70534bd443b15aaf1c182b281085f49892d7c))

## [3.0.0-v3-studio.7](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.6...v3.0.0-v3-studio.7) (2022-11-02)

### Bug Fixes

- compiled for sanity 3.0.0-rc.0 ([455b81c](https://github.com/sanity-io/google-maps-input/commit/455b81cd225634290c8af95f9726cc732db42d58))

## [3.0.0-v3-studio.6](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.5...v3.0.0-v3-studio.6) (2022-10-27)

### Bug Fixes

- **deps:** dev-preview.22 ([c637a35](https://github.com/sanity-io/google-maps-input/commit/c637a35b2e5d545e135ccf9e6b91b4092e20ad75))

## [3.0.0-v3-studio.5](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.4...v3.0.0-v3-studio.5) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([82ece5d](https://github.com/sanity-io/google-maps-input/commit/82ece5d2171a24ee086364e94f30366c14bbd74d))

## [3.0.0-v3-studio.4](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.3...v3.0.0-v3-studio.4) (2022-09-28)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#3](https://github.com/sanity-io/google-maps-input/issues/3)) ([bc361e2](https://github.com/sanity-io/google-maps-input/commit/bc361e25aa75cc7bb0e1c2e22a944586b26b0396))
- improve peer deps ([5c9c2fc](https://github.com/sanity-io/google-maps-input/commit/5c9c2fcf43e554fb24e3de2549468aa6b4e6360d))

## [3.0.0-v3-studio.3](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.2...v3.0.0-v3-studio.3) (2022-09-15)

### Bug Fixes

- **deps:** sanity 3.0.0-dev-preview.17 and ui 0.38 ([e70074d](https://github.com/sanity-io/google-maps-input/commit/e70074d0e615e04c82e5012613cd00b1186a2216))

## [3.0.0-v3-studio.2](https://github.com/sanity-io/google-maps-input/compare/v3.0.0-v3-studio.1...v3.0.0-v3-studio.2) (2022-09-09)

### Bug Fixes

- **deps:** updated @sanity/ui ([a84ed1c](https://github.com/sanity-io/google-maps-input/commit/a84ed1ccd7f7ec6673eaf79ad5926bb483f58092))
