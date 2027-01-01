# sanity-plugin-media

## 7.1.4

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update `react-dropzone` to v20, `filesize` to v11, `copy-to-clipboard` to v4 and `@tanem/react-nprogress` to v7, along with `@reduxjs/toolkit`, `react-redux`, `react-virtuoso` and `redux-observable`

- [#2656](https://github.com/sanity-io/plugins/pull/2656) [`4ee2274`](https://github.com/sanity-io/plugins/commit/4ee2274208c7539b6123a9fe36ac8e3bb7d2a72a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update dependencies.

## 7.1.3

### Patch Changes

- [#2616](https://github.com/sanity-io/plugins/pull/2616) [`96ed066`](https://github.com/sanity-io/plugins/commit/96ed0667a2449cf91369ea522abc92f2fb866e3d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @reduxjs/toolkit to ^2.16.0

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 7.1.2

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 7.1.1

### Patch Changes

- [#2553](https://github.com/sanity-io/plugins/pull/2553) [`35c3255`](https://github.com/sanity-io/plugins/commit/35c3255d41b7b1e030856964139ab4a56d7cdd00) Thanks [@stipsan](https://github.com/stipsan)! - Accept Studio v7's `groq` alongside v6 (`^6.28.0 || ^7.0.0`), so a v7 Studio no longer installs a v6 copy of it for the plugin

## 7.1.0

### Minor Changes

- [#2223](https://github.com/sanity-io/plugins/pull/2223) [`09dc2ef`](https://github.com/sanity-io/plugins/commit/09dc2efa098792238ad6f71cf5007685a2b23f90) Thanks [@trostum](https://github.com/trostum)! - Add search, tag and folder filters to the "Choose a replacement image" dialog, and ask for confirmation before replacing. The dialog runs its own search across all images, independent of the browser's current search and filters, and the confirmation step shows the current and replacement image side by side with the number of documents that will be updated.

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 7.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

## 6.6.7

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The referring documents list in the asset dialog now loads on demand with its own loading state, so the Studio preview internals it uses are no longer loaded with the plugin. Document ID helpers now come from `@sanity/client/csm`.

## 6.6.6

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/client to ^8.17.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 6.6.5

### Patch Changes

- [#2337](https://github.com/sanity-io/plugins/pull/2337) [`140dbd5`](https://github.com/sanity-io/plugins/commit/140dbd57ef5e3b0f1de8c435bf97a44a8315509e) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `pluralize` dependency. The plugin only pluralizes "asset", "file" and "image", which a small local helper now handles.

- [#2352](https://github.com/sanity-io/plugins/pull/2352) [`f6f9e04`](https://github.com/sanity-io/plugins/commit/f6f9e0420f9a1d7e83f1c7805afb5bef7883cc12) Thanks [@stipsan](https://github.com/stipsan)! - Replace the `WithReferringDocuments` component, which is removed in the next major version of `sanity`, with the `useReferringDocuments` hook.

## 6.6.4

### Patch Changes

- [#2328](https://github.com/sanity-io/plugins/pull/2328) [`503d566`](https://github.com/sanity-io/plugins/commit/503d566e55675d5acac0083604875ab0629f5115) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the direct `redux` dependency. The only use was a type import, which now comes from `@reduxjs/toolkit`.

## 6.6.3

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 6.6.2

### Patch Changes

- [#2296](https://github.com/sanity-io/plugins/pull/2296) [`aa0cc5d`](https://github.com/sanity-io/plugins/commit/aa0cc5de119e54f4b485582cf87073edbedce1f7) Thanks [@tillschweneker](https://github.com/tillschweneker)! - Open a referring document from the asset's References tab by its published id and type, so the structure tool resolves it to its place in the desk structure even when the document has a draft

## 6.6.1

### Patch Changes

- [#2061](https://github.com/sanity-io/plugins/pull/2061) [`078ac51`](https://github.com/sanity-io/plugins/commit/078ac519789b6a95f15cc62e66a7296d5a17fe25) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Search alt text, title, description, and credit line when those fields are stored per locale

- [#2276](https://github.com/sanity-io/plugins/pull/2276) [`e5b5459`](https://github.com/sanity-io/plugins/commit/e5b54597e16d1e14e1724d417c1b49fea57812b0) Thanks [@coreyward](https://github.com/coreyward)! - Update dependencies `zod` to ^4.6.7 and `@hookform/resolvers` to ^6.0.2

## 6.6.0

### Minor Changes

- [#2016](https://github.com/sanity-io/plugins/pull/2016) [`c7408b1`](https://github.com/sanity-io/plugins/commit/c7408b122db8816e511e52f621482849e61537be) Thanks [@trostum](https://github.com/trostum)! - Add "Title: A to Z" and "Title: Z to A" sort options to the sort order dropdown. When `locales` are configured, title sorting coalesces through the configured locales in declared order.

## 6.5.0

### Minor Changes

- [#2233](https://github.com/sanity-io/plugins/pull/2233) [`71cc47d`](https://github.com/sanity-io/plugins/commit/71cc47de9c7768eac42eb9c8e1ef1d52871ec46b) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Show the asset document ID in the asset details panel

### Patch Changes

- [#2075](https://github.com/sanity-io/plugins/pull/2075) [`dad9ada`](https://github.com/sanity-io/plugins/commit/dad9ada4fe44d69b8b8d531d6f3815d6efff2dbf) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix Save and close ignoring the click when creating or editing a tag, or creating a folder, from the media browser

- [#2082](https://github.com/sanity-io/plugins/pull/2082) [`d0cd298`](https://github.com/sanity-io/plugins/commit/d0cd298e526c09acefddd87ab69a4a46c8592f02) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix Media search failing when the query contains an apostrophe, such as `don't`

## 6.4.0

### Minor Changes

- [#2017](https://github.com/sanity-io/plugins/pull/2017) [`8349010`](https://github.com/sanity-io/plugins/commit/8349010f06117b839432b2b500a10ca9ed695cbb) Thanks [@trostum](https://github.com/trostum)! - Show when the asset was uploaded ("Uploaded") in the asset details metadata panel

### Patch Changes

- [#2231](https://github.com/sanity-io/plugins/pull/2231) [`362762b`](https://github.com/sanity-io/plugins/commit/362762b94df6f4f04bd5c6407f7465a5a5bfd523) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix the asset grid jumping back and forth between two scroll positions after scrolling, by opting the grid's scroller out of browser scroll anchoring

## 6.3.5

### Patch Changes

- [#2170](https://github.com/sanity-io/plugins/pull/2170) [`ea794b7`](https://github.com/sanity-io/plugins/commit/ea794b7181eb3f36348529d1a566f79bfff82eb2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.90.0

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 6.3.4

### Patch Changes

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 6.3.3

### Patch Changes

- [#1947](https://github.com/sanity-io/plugins/pull/1947) [`2d83ac7`](https://github.com/sanity-io/plugins/commit/2d83ac79cad3d8946b09fa06efa7d94de3370ff6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.89.0

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

- [#2134](https://github.com/sanity-io/plugins/pull/2134) [`d3ceaaa`](https://github.com/sanity-io/plugins/commit/d3ceaaad3f943a886dc412138eaa73e07cc98182) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^6.0.2

## 6.3.2

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 6.3.1

### Patch Changes

- [#2028](https://github.com/sanity-io/plugins/pull/2028) [`82ac806`](https://github.com/sanity-io/plugins/commit/82ac806a4d84a0f71caf07f412c7d6e8a2a2c770) Thanks [@stipsan](https://github.com/stipsan)! - Remove `crossOrigin="anonymous"` from the image thumbnail component. The Firefox Opaque Response Blocking issue it worked around — Sanity CDN asset responses sending `Vary: Origin` — is fixed at the API gateway, verified by green Firefox e2e runs in [sanity-io/sanity#14928](https://github.com/sanity-io/sanity/pull/14928). Thumbnails now load in Firefox without the client opting into CORS requests, so the workaround added in [#1108](https://github.com/sanity-io/plugins/pull/1108) (thanks [@oxygensmith](https://github.com/oxygensmith)) is no longer needed.

## 6.3.0

### Minor Changes

- [#2014](https://github.com/sanity-io/plugins/pull/2014) [`e58d1af`](https://github.com/sanity-io/plugins/commit/e58d1af6021af6551fd7d7713743e1864e1f7d40) Thanks [@ovsw](https://github.com/ovsw)! - Ctrl-click (Cmd-click on macOS) an asset in the grid or table to toggle its pick without opening it.

- [#2014](https://github.com/sanity-io/plugins/pull/2014) [`e58d1af`](https://github.com/sanity-io/plugins/commit/e58d1af6021af6551fd7d7713743e1864e1f7d40) Thanks [@ovsw](https://github.com/ovsw)! - Drag assets onto folders in the folder panel to move them. Dragging a picked asset moves every picked asset; dragging an unpicked asset moves only that one. Dropping on "All assets" removes the dragged assets from their folder.

## 6.2.0

### Minor Changes

- [#2008](https://github.com/sanity-io/plugins/pull/2008) [`1cc4b98`](https://github.com/sanity-io/plugins/commit/1cc4b98b97baab4a2443582e57de395011bcd44d) Thanks [@richhiggins](https://github.com/richhiggins)! - Add `showMediaLibraryAssets` option (default `true`). When set to `false`, assets managed by the Sanity Media Library are excluded from the Media browser grid, asset picker queries, folder counts and realtime listeners. Media Library assets are detected by their `media` reference (`media-library:...`) — the reliable signal — with `source.name` (`sanity-media-library`) as an optional confirmation, so links that omit the optional `source` field are still excluded.

## 6.1.8

### Patch Changes

- [#1980](https://github.com/sanity-io/plugins/pull/1980) [`e72267a`](https://github.com/sanity-io/plugins/commit/e72267a9644f374a89fc2ec4567da1b23b93e7bf) Thanks [@wiiiimm](https://github.com/wiiiimm)! - Keep Media tool epics alive across React strict mode's simulated remount so the browser loads in `sanity dev`.

## 6.1.7

### Patch Changes

- [#1851](https://github.com/sanity-io/plugins/pull/1851) [`d0f77d2`](https://github.com/sanity-io/plugins/commit/d0f77d2faee25facc4bbd7b94a292ada1234eaf6) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Improve Media UI accessibility for tag creation (Create tag / Toggle tags panel aria-labels), stop Media browser epics on unmount, and expand automated test coverage

## 6.1.6

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 6.1.5

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1856](https://github.com/sanity-io/plugins/pull/1856) [`0c770b1`](https://github.com/sanity-io/plugins/commit/0c770b110f816f97b9c766b985d52e97918a82ac) Thanks [@stipsan](https://github.com/stipsan)! - Replace deprecated Redux and RxJS APIs (`UnknownAction`, `throwError` factory). Remaining Sanity UI theme deprecations are deferred with targeted lint disables.

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

- [#1922](https://github.com/sanity-io/plugins/pull/1922) [`22c8082`](https://github.com/sanity-io/plugins/commit/22c8082f6ecc377dd1978267d849113cd2477b49) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to v8

## 6.1.4

### Patch Changes

- [#1904](https://github.com/sanity-io/plugins/pull/1904) [`3c18bf9`](https://github.com/sanity-io/plugins/commit/3c18bf9e3c8a235349b506d1f80fe5a7141503f2) Thanks [@trostum](https://github.com/trostum)! - Fix folder reference being lost when saving asset metadata (title, alt text, description, tags)

## 6.1.3

### Patch Changes

- [#1889](https://github.com/sanity-io/plugins/pull/1889) [`27c5b19`](https://github.com/sanity-io/plugins/commit/27c5b1921353f3491075075f318438740ec52df9) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.85.0

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/client to ^7.26.2, nanoid to ^6.0.1, groq to ^6.9.1, testing-library packages, and @sanity/ui to ^4.0.1

## 6.1.2

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 6.1.1

### Patch Changes

- [#1840](https://github.com/sanity-io/plugins/pull/1840) [`a723c55`](https://github.com/sanity-io/plugins/commit/a723c554df91d9fe160551f77454162f5fca2c75) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix Save staying disabled when editing filename, title, alt text, or description in the asset details dialog

## 6.1.0

### Minor Changes

- [#1119](https://github.com/sanity-io/plugins/pull/1119) [`ab39674`](https://github.com/sanity-io/plugins/commit/ab3967405db1d091cab1a9745a3f1dda8d79b1d5) Thanks [@lud-hu](https://github.com/lud-hu)! - Add an "Edit Media" asset source so media details (alt text, title, tags, etc.) can be edited directly from an image or file field on a document, without opening the full Media tool.

- [#1117](https://github.com/sanity-io/plugins/pull/1117) [`6f4316d`](https://github.com/sanity-io/plugins/commit/6f4316d3d1692326dc40d2e10fa655278e033df7) Thanks [@nickeforsberg](https://github.com/nickeforsberg)! - Add an `excludeTags` option that hides assets referencing the listed `media.tag` slugs (`name.current` values). Excluded assets are omitted from the Media browser grid and asset-picker queries, and the matching tags are hidden from the tag sidebar and tag search facet. The asset edit dialog still lists all tags so you can assign or remove them on an open asset.

- [#1121](https://github.com/sanity-io/plugins/pull/1121) [`30fa7e2`](https://github.com/sanity-io/plugins/commit/30fa7e24e642ccf6dcb30925f7bf95e720d98467) Thanks [@bobbygeo](https://github.com/bobbygeo), [@pedrobonamin](https://github.com/pedrobonamin)! - Add folder management to the media browser

  - Organise assets into nested folders, backed by a new `media.folder` document type (a `name` plus a weak `parent` reference) and a single weak `opt.media.folder` reference on each asset (mirroring how tags work). Renaming a folder is a one-field document write regardless of how many assets it contains.
  - Browse folders in a dedicated sidebar tree, with breadcrumb navigation, create / rename / delete flows, a bulk "Move to folder" dialog, and per-asset folder controls in the asset details dialog. The default "All assets" view lists every asset; opening a folder filters the list to that folder.
  - Deleting a folder removes only the folder document — its assets stay in the library with their folder assignment cleared, and nested folders move up one level.
  - Support multi-select insert when the media plugin is used as an asset source for array (multiple) fields.

- [#1115](https://github.com/sanity-io/plugins/pull/1115) [`e7ec6e6`](https://github.com/sanity-io/plugins/commit/e7ec6e6417f7d4f6da1664aa4ab824daf4deea1f) Thanks [@am0wa](https://github.com/am0wa)! - Extract `image` (`sanity.imageExifTags`) metadata on asset upload and include it in asset queries. The asset edit dialog now pre-fills the Description field from the image's `ImageDescription` EXIF tag as a fallback for image assets.

- [#1118](https://github.com/sanity-io/plugins/pull/1118) [`186e29c`](https://github.com/sanity-io/plugins/commit/186e29cd1cba62a6796ec961215d904983f98a15) Thanks [@Polleke007](https://github.com/Polleke007), [@joepvandepol](https://github.com/joepvandepol)! - Add the ability to replace a selected asset with another one and update all of its references across documents

  When a single asset is selected, a new **Replace** action opens an overview where you can pick a replacement asset. Every document that references the original asset (including deeply nested image fields) is re-pointed to the chosen asset. Ported from sanity-io/sanity-plugin-media#236.

### Patch Changes

- [#1807](https://github.com/sanity-io/plugins/pull/1807) [`9e2a955`](https://github.com/sanity-io/plugins/commit/9e2a955ddd075c5e85deaac50ac048f4003d7b7f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.84.0

- [#1108](https://github.com/sanity-io/plugins/pull/1108) [`1dc3a7b`](https://github.com/sanity-io/plugins/commit/1dc3a7b50e49358b46cefd2413c4d0fe6597c71e) Thanks [@oxygensmith](https://github.com/oxygensmith)! - Add `crossOrigin="anonymous"` to the image thumbnail component so thumbnails load in Firefox. Firefox's Opaque Response Blocking would otherwise block Sanity CDN asset responses (which send `Vary: Origin`) when requested without an `Origin` header.

## 6.0.9

### Patch Changes

- [#1362](https://github.com/sanity-io/plugins/pull/1362) [`6c2470e`](https://github.com/sanity-io/plugins/commit/6c2470e3193830d719a783eba82b4cb9c5bdb2a6) Thanks [@stipsan](https://github.com/stipsan)! - Replace ReduxProvider class component with a function component

## 6.0.8

### Patch Changes

- [#1750](https://github.com/sanity-io/plugins/pull/1750) [`95509fd`](https://github.com/sanity-io/plugins/commit/95509fd0434a8b2235b064cba6f6028e7f756331) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.83.0

## 6.0.7

### Patch Changes

- [#1717](https://github.com/sanity-io/plugins/pull/1717) [`d268b24`](https://github.com/sanity-io/plugins/commit/d268b2415f4dfab1d555e5144516314bd1225cf5) Thanks [@stipsan](https://github.com/stipsan)! - Align `groq` with the Sanity Studio `^6.6.0` catalog

## 6.0.6

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

## 6.0.5

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 6.0.4

### Patch Changes

- [#1639](https://github.com/sanity-io/plugins/pull/1639) [`48e32f9`](https://github.com/sanity-io/plugins/commit/48e32f962bea75d96eed929fbda805782d2a9b04) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.82.0

- [#1641](https://github.com/sanity-io/plugins/pull/1641) [`2087502`](https://github.com/sanity-io/plugins/commit/2087502d5c94b9feb4964ef5939ea06f924f46a4) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-virtuoso to ^4.18.11

- [#1569](https://github.com/sanity-io/plugins/pull/1569) [`1d5f733`](https://github.com/sanity-io/plugins/commit/1d5f73373bd7adabf2ca552fead9af4b2958a83e) Thanks [@stipsan](https://github.com/stipsan)! - Import `date-fns` functions from subpaths instead of the barrel, matching Sanity Studio core

## 6.0.3

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 6.0.2

### Patch Changes

- [#1523](https://github.com/sanity-io/plugins/pull/1523) [`e2ccb40`](https://github.com/sanity-io/plugins/commit/e2ccb409d4c60713ba92f6ffa0a0a4d0f627270e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency groq to ^6.5.0

- [#1577](https://github.com/sanity-io/plugins/pull/1577) [`1c5abb6`](https://github.com/sanity-io/plugins/commit/1c5abb6e6ab8055743d55f0fc75df957e9fab5d8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to v6

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

- [#1592](https://github.com/sanity-io/plugins/pull/1592) [`0cad29a`](https://github.com/sanity-io/plugins/commit/0cad29acd98da1724f7d215be1c81de1bb0b5f7d) Thanks [@stipsan](https://github.com/stipsan)! - Fix Tags panel toggle on viewports wider than 1920px by using `useMediaIndex` from `@sanity/ui`

## 6.0.1

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 6.0.0

### Major Changes

- [#1560](https://github.com/sanity-io/plugins/pull/1560) [`c270307`](https://github.com/sanity-io/plugins/commit/c270307ace6fa6fd0bb615aa68352ed6fd3d7a52) Thanks [@stipsan](https://github.com/stipsan)! - Enable React Compiler

  The package is now built with React Compiler targeting React 19, so published components are memoized automatically. As a result the `react` and `react-dom` peer dependencies are tightened from `^18.3 || ^19` to `^19.2`, since the compiled output relies on `react/compiler-runtime`. In practice this doesn't drop any supported setup: the `sanity` peer dependency (`^5 || ^6.0.0-0`) already requires React 19.2.

## 5.0.13

### Patch Changes

- [#1555](https://github.com/sanity-io/plugins/pull/1555) [`5ade159`](https://github.com/sanity-io/plugins/commit/5ade159d97951a87867d225b72d6008cdc5e7fd6) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update sanity monorepo to ^6.4.0

## 5.0.12

### Patch Changes

- [#1518](https://github.com/sanity-io/plugins/pull/1518) [`aff509d`](https://github.com/sanity-io/plugins/commit/aff509d2c83722b2fd06d482840fb5be7fdbb1bc) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-virtuoso to ^4.18.10

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- [#1547](https://github.com/sanity-io/plugins/pull/1547) [`78c04b4`](https://github.com/sanity-io/plugins/commit/78c04b45aa830c3fb6337da7cc81ac23b0626a22) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.81.0

## 5.0.11

### Patch Changes

- [#1476](https://github.com/sanity-io/plugins/pull/1476) [`b8bc962`](https://github.com/sanity-io/plugins/commit/b8bc96275b26a3d219a55cd22e3d29b27e331e11) Thanks [@stipsan](https://github.com/stipsan)! - Replace redundant type assertions with `satisfies` checks and return type annotations (internal refactor, no API change)

## 5.0.10

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior.

## 5.0.9

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 5.0.8

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 5.0.7

### Patch Changes

- [#1474](https://github.com/sanity-io/plugins/pull/1474) [`555ef6e`](https://github.com/sanity-io/plugins/commit/555ef6e1de0a3ae72bc584f5755c0bd325db1303) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency typescript to v6

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 5.0.6

### Patch Changes

- [#1457](https://github.com/sanity-io/plugins/pull/1457) [`a45f0bb`](https://github.com/sanity-io/plugins/commit/a45f0bbebcdf87f3fed0e9f72a48e4487c8020cb) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update sanity monorepo to ^6.3.0

- [#1363](https://github.com/sanity-io/plugins/pull/1363) [`f9acf7c`](https://github.com/sanity-io/plugins/commit/f9acf7c0599e63feb30509f7d42ff941a01e2d35) Thanks [@stipsan](https://github.com/stipsan)! - Replace `React.forwardRef` with the React 19 ref-as-prop pattern (internal refactor, no API change)

## 5.0.5

### Patch Changes

- [#1432](https://github.com/sanity-io/plugins/pull/1432) [`3575908`](https://github.com/sanity-io/plugins/commit/3575908bed86a22f435d4fb22442af95be9e6e29) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^5.1.16

- [#1447](https://github.com/sanity-io/plugins/pull/1447) [`c202da0`](https://github.com/sanity-io/plugins/commit/c202da049e6e6bfa1bc1a25c74a7471e35235eca) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-virtuoso to ^4.18.9

- [#1451](https://github.com/sanity-io/plugins/pull/1451) [`71f8620`](https://github.com/sanity-io/plugins/commit/71f8620ddb285f29a0d27ceb746c52cfb73acf8e) Thanks [@stipsan](https://github.com/stipsan)! - Remove `react-is` from peerDependencies to satisfy `@sanity/pkg-utils` validation

## 5.0.4

### Patch Changes

- [#1404](https://github.com/sanity-io/plugins/pull/1404) [`9c78e97`](https://github.com/sanity-io/plugins/commit/9c78e974ed51eceedf08110b9e9a30ec6772d64b) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update sanity monorepo to ^6.2.0

## 5.0.3

### Patch Changes

- [#1396](https://github.com/sanity-io/plugins/pull/1396) [`6e30c3c`](https://github.com/sanity-io/plugins/commit/6e30c3c6d454cb05e08b23dcc7cba7c8b7c8e72b) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-hook-form to ^7.80.0

- [#1400](https://github.com/sanity-io/plugins/pull/1400) [`169782e`](https://github.com/sanity-io/plugins/commit/169782e2f6fc6b91ab6c7efaae197a65b6a55640) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to ^5.1.15

## 5.0.2

### Patch Changes

- [#1383](https://github.com/sanity-io/plugins/pull/1383) [`e4231ba`](https://github.com/sanity-io/plugins/commit/e4231bad0ca3ac4e1be0027aeaf55140d07269b8) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency nanoid to v5

## 5.0.1

### Patch Changes

- [`6534752`](https://github.com/sanity-io/plugins/commit/653475267ee8bd378bd91fa543f259a04102852e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): Update nanoid from v3 to v4

## 5.0.0

### Major Changes

- [#1354](https://github.com/sanity-io/plugins/pull/1354) [`3217cf8`](https://github.com/sanity-io/plugins/commit/3217cf801b2e84f41336d6ffa097dd77289a0383) Thanks [@stipsan](https://github.com/stipsan)! - Drop the CommonJS build and require Sanity Studio v5 or v6

  The plugin is now published as ESM only and no longer ships a CommonJS (`require`) build. The `sanity` peer dependency is also tightened to `^5 || ^6.0.0-0`, dropping declared support for Studio v3 and v4. Sanity Studio v5+ is pure ESM and the supported Node.js versions handle `require(esm)`, so a separate CommonJS build is no longer needed and only risks two copies of the code ending up in the module tree.

### Patch Changes

- [#1353](https://github.com/sanity-io/plugins/pull/1353) [`5ff7063`](https://github.com/sanity-io/plugins/commit/5ff70639f75bce2a4d7ef88aa2ec03d82cae4acc) Thanks [@stipsan](https://github.com/stipsan)! - Remove the obsolete `@sanity/incompatible-plugin` Sanity Studio v2 compatibility shim (`sanity.json` and `v2-incompatible.js`)

- [#1352](https://github.com/sanity-io/plugins/pull/1352) [`2bae6e5`](https://github.com/sanity-io/plugins/commit/2bae6e5c958d7b90449a13a9ef57ea45f831a454) Thanks [@stipsan](https://github.com/stipsan)! - Remove `src` from the published `files` array; only the compiled `dist` output is published.

## 4.3.6

### Patch Changes

- [#1295](https://github.com/sanity-io/plugins/pull/1295) [`3024eab`](https://github.com/sanity-io/plugins/commit/3024eab48dcc4ce3f0838a585fda6f5129a906b7) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @hookform/resolvers to ^3.10.0

- [#1300](https://github.com/sanity-io/plugins/pull/1300) [`1899536`](https://github.com/sanity-io/plugins/commit/18995360fcf9f989bbff44be439682f874a5f977) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @reduxjs/toolkit to ^2.12.0

- [#1304](https://github.com/sanity-io/plugins/pull/1304) [`5d2195a`](https://github.com/sanity-io/plugins/commit/5d2195a8b56b1907391a6bfb9cff9ca5448bc9dc) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/uuid to ^3.0.3

- [#1305](https://github.com/sanity-io/plugins/pull/1305) [`daf9a60`](https://github.com/sanity-io/plugins/commit/daf9a606b851a12da1b96b51589645374978360b) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @tanem/react-nprogress to ^5.0.63

- [#1310](https://github.com/sanity-io/plugins/pull/1310) [`c97c545`](https://github.com/sanity-io/plugins/commit/c97c54546a68e4c89dd0e6de655e49e573821046) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency copy-to-clipboard to ^3.3.3

- [#1312](https://github.com/sanity-io/plugins/pull/1312) [`6c222d1`](https://github.com/sanity-io/plugins/commit/6c222d1508e3f560db21d51baaca397f5fc30cea) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency filesize to ^9.0.11

- [#1318](https://github.com/sanity-io/plugins/pull/1318) [`24fe4d7`](https://github.com/sanity-io/plugins/commit/24fe4d751650a456640faa7517f5883b92a9102e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency nanoid to ^3.3.12

- [#1320](https://github.com/sanity-io/plugins/pull/1320) [`7da3682`](https://github.com/sanity-io/plugins/commit/7da368238e0a26c364c22cf8b7e5dc94fddd48b6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-dropzone to ^11.7.1

- [#1321](https://github.com/sanity-io/plugins/pull/1321) [`ca52ded`](https://github.com/sanity-io/plugins/commit/ca52dedfb0c15d71f9643bcaa7320fa6df61920d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-hook-form to ^7.79.0

- [#1325](https://github.com/sanity-io/plugins/pull/1325) [`a4cfd08`](https://github.com/sanity-io/plugins/commit/a4cfd085c8c226a3001a3357a0fc425af1cb8656) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-redux to ^9.3.0

- [#1326](https://github.com/sanity-io/plugins/pull/1326) [`c9393a2`](https://github.com/sanity-io/plugins/commit/c9393a295e8ae5da7aaea62b276f89e9f4c63b29) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-select to ^5.10.2

- [#1328](https://github.com/sanity-io/plugins/pull/1328) [`59dad41`](https://github.com/sanity-io/plugins/commit/59dad4101e6a8baf56495b4b2a6f54d816e06f94) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-virtuoso to ^4.18.7

- [#1333](https://github.com/sanity-io/plugins/pull/1333) [`fd0a23c`](https://github.com/sanity-io/plugins/commit/fd0a23cba266df724c5e542aa471d0b111f16bf4) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency zod to ^3.25.76

- [#1339](https://github.com/sanity-io/plugins/pull/1339) [`26ff1a7`](https://github.com/sanity-io/plugins/commit/26ff1a7a06b3837a08b7befee5486988cc45645e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @hookform/resolvers to v4.1.3

- [#1342](https://github.com/sanity-io/plugins/pull/1342) [`9a60eae`](https://github.com/sanity-io/plugins/commit/9a60eae5de3cce25317b38c5d6fc070651a33c0d) Thanks [@stipsan](https://github.com/stipsan)! - Clean up unused internal files and exports now that the package is covered by knip.

- [#1347](https://github.com/sanity-io/plugins/pull/1347) [`fabdc72`](https://github.com/sanity-io/plugins/commit/fabdc726bb1c9abee0e16252422ebd27a3d8e428) Thanks [@stipsan](https://github.com/stipsan)! - Adopt the shared monorepo TypeScript and lint conventions (shared `@repo/tsconfig`, type-aware linting, styled-components Babel transform) and fix the type errors surfaced by the stricter config.

## 4.3.5

### Patch Changes

- [#1205](https://github.com/sanity-io/plugins/pull/1205) [`a0c60af`](https://github.com/sanity-io/plugins/commit/a0c60af8b19d67cf8c4caaf6d166ff906fc6f73e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency rxjs to ^7.8.2

- [#1206](https://github.com/sanity-io/plugins/pull/1206) [`989b4f4`](https://github.com/sanity-io/plugins/commit/989b4f49ea29954cc5a2bb072c79f1b44eec25d3) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update sanity monorepo

- [#1215](https://github.com/sanity-io/plugins/pull/1215) [`d18625a`](https://github.com/sanity-io/plugins/commit/d18625a2a396f71b803814a11f1a72fde69885e6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update sanity monorepo to v6

## 4.3.4

### Patch Changes

- [#1184](https://github.com/sanity-io/plugins/pull/1184) [`0e56680`](https://github.com/sanity-io/plugins/commit/0e56680d767d3c4974d1d2fe860d962e9953269d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

- [#1185](https://github.com/sanity-io/plugins/pull/1185) [`91055eb`](https://github.com/sanity-io/plugins/commit/91055ebe32d5e78dfbf717bcc0b55387be46bb9d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/ui to ^3.2.0

## 4.3.3

### Patch Changes

- [#1128](https://github.com/sanity-io/plugins/pull/1128) [`fd78991`](https://github.com/sanity-io/plugins/commit/fd7899182e4d591365ac77589113e2e41ad693c3) Thanks [@stipsan](https://github.com/stipsan)! - Migrate to ESM (`"type": "module"`) and upgrade `@sanity/pkg-utils` to v10, as required by `@sanity/plugin-kit`. The package still ships both ESM and CommonJS builds via the `exports` map, so consumers are unaffected.

## 4.3.2

### Patch Changes

- [#978](https://github.com/sanity-io/plugins/pull/978) [`72976d5`](https://github.com/sanity-io/plugins/commit/72976d5012a09821198ddfb910de375e69f14855) Thanks [@robinpyon](https://github.com/robinpyon), [@stipsan](https://github.com/stipsan), [@snorrees](https://github.com/snorrees), [@rexxars](https://github.com/rexxars), [@bjoerge](https://github.com/bjoerge), [@Grsmto](https://github.com/Grsmto), [@Shastel](https://github.com/Shastel), [@RitaDias](https://github.com/RitaDias), [@SimeonGriggs](https://github.com/SimeonGriggs), [@thebiggianthead](https://github.com/thebiggianthead), [@osnoser1](https://github.com/osnoser1), [@Hahlh](https://github.com/Hahlh), [@coreyward](https://github.com/coreyward), [@tractorcow](https://github.com/tractorcow), [@einarlove](https://github.com/einarlove), [@hdoro](https://github.com/hdoro), [@joshuaellis](https://github.com/joshuaellis), [@LucaArgentieri](https://github.com/LucaArgentieri), [@mxmzb](https://github.com/mxmzb), [@nickrttn](https://github.com/nickrttn), [@nkgentile](https://github.com/nkgentile), [@oleg1357](https://github.com/oleg1357), [@pedrobonamin](https://github.com/pedrobonamin), [@r3nanp](https://github.com/r3nanp), [@wiiiimm](https://github.com/wiiiimm)! - Move sanity-plugin-media to the [sanity-io/plugins](https://github.com/sanity-io/plugins) monorepo. No functional changes.

## [4.3.1](https://github.com/sanity-io/sanity-plugin-media/compare/v4.3.0...v4.3.1) (2026-06-09)

### Bug Fixes

- **deps:** add support for sanity v6 prerelease versions ([#297](https://github.com/sanity-io/sanity-plugin-media/issues/297)) ([dcd94e6](https://github.com/sanity-io/sanity-plugin-media/commit/dcd94e6450ddc54088af65f9bc9316b35b12f140))

## [4.3.0](https://github.com/sanity-io/sanity-plugin-media/compare/v4.2.0...v4.3.0) (2026-05-13)

### Features

- Auto-tag images on upload ([#274](https://github.com/sanity-io/sanity-plugin-media/issues/274)) ([d454ae0](https://github.com/sanity-io/sanity-plugin-media/commit/d454ae0e56404041b9b60ea97fc94bd10e037260))

## [4.2.0](https://github.com/sanity-io/sanity-plugin-media/compare/v4.1.1...v4.2.0) (2026-04-23)

### Features

- localized asset fields options ([#271](https://github.com/sanity-io/sanity-plugin-media/issues/271)) ([17c46fe](https://github.com/sanity-io/sanity-plugin-media/commit/17c46fef889e1d655de452062a4fa66b6443fa02))

## [4.1.1](https://github.com/sanity-io/sanity-plugin-media/compare/v4.1.0...v4.1.1) (2025-12-17)

### Bug Fixes

- allow sanity v5 as peer dependency ([#270](https://github.com/sanity-io/sanity-plugin-media/issues/270)) ([be3d114](https://github.com/sanity-io/sanity-plugin-media/commit/be3d11422e019a082f2428db99b4b4a81d5131fb))

## [4.1.0](https://github.com/sanity-io/sanity-plugin-media/compare/v4.0.0...v4.1.0) (2025-12-04)

### Features

- allow 'directUploads' option on the tool ([#266](https://github.com/sanity-io/sanity-plugin-media/issues/266)) ([aabaf2c](https://github.com/sanity-io/sanity-plugin-media/commit/aabaf2cb706fc3631f3a6b49403fc443a7c9bceb))
- create ability to define a custom compoenent to present details ([#267](https://github.com/sanity-io/sanity-plugin-media/issues/267)) ([d334712](https://github.com/sanity-io/sanity-plugin-media/commit/d334712b2bab248d2e142152cf5060be0fee1db6))

### Bug Fixes

- update date-fns imports to v4 syntax ([#263](https://github.com/sanity-io/sanity-plugin-media/issues/263)) ([fb82858](https://github.com/sanity-io/sanity-plugin-media/commit/fb8285837b0423a6ce67801b935aee519f1c7003)), closes [#262](https://github.com/sanity-io/sanity-plugin-media/issues/262)

## [4.0.0](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.5...v4.0.0) (2025-07-31)

### ⚠ BREAKING CHANGES

- **deps:** update dependency @sanity/ui to v3 (#261)

### Bug Fixes

- **deps:** update dependency @sanity/ui to v3 ([#261](https://github.com/sanity-io/sanity-plugin-media/issues/261)) ([3321238](https://github.com/sanity-io/sanity-plugin-media/commit/3321238555f3dff8cdd4f9e9764ef74c31819c77))

## [3.0.5](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.4...v3.0.5) (2025-07-31)

### Bug Fixes

- remove `@sanity/ui` from peer deps ([d239ca7](https://github.com/sanity-io/sanity-plugin-media/commit/d239ca730d51481187cbb08751f15898bb0cabf8))

## [3.0.4](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.3...v3.0.4) (2025-07-10)

### Bug Fixes

- **deps:** allow studio v4 in peer dep ranges ([#259](https://github.com/sanity-io/sanity-plugin-media/issues/259)) ([5aea7a7](https://github.com/sanity-io/sanity-plugin-media/commit/5aea7a714331db4b1e3d30fea6edb392ff3ce198))

## [3.0.3](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.2...v3.0.3) (2025-06-04)

### Bug Fixes

- fixed grid view only show 1 item bug ([#255](https://github.com/sanity-io/sanity-plugin-media/issues/255)) ([9b5002b](https://github.com/sanity-io/sanity-plugin-media/commit/9b5002b03ecfcaba16e717a2ebc5f7b6300dc45c))

## [3.0.3](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.2...v3.0.3) (2025-04-30)

### Bug Fixes

- fix: forward refs in AssetGridVirtualized ListContainer/ItemContainer for react-virtuoso compatibility ([see details](https://github.com/sanity-io/sanity-plugin-media/commit/HEAD))

## [3.0.2](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.1...v3.0.2) (2025-03-19)

### Bug Fixes

- **deps:** Update dependency date-fns to v4 ([#247](https://github.com/sanity-io/sanity-plugin-media/issues/247)) ([4c16590](https://github.com/sanity-io/sanity-plugin-media/commit/4c1659067e1109583507172ea719146083f5f416))
- update date-fns to v3 ([#220](https://github.com/sanity-io/sanity-plugin-media/issues/220)) ([a8f02e0](https://github.com/sanity-io/sanity-plugin-media/commit/a8f02e03236cdd76edcb8057d09318e3fdfec724))

## [3.0.1](https://github.com/sanity-io/sanity-plugin-media/compare/v3.0.0...v3.0.1) (2025-03-07)

### Bug Fixes

- animate tooltips ([3e7487c](https://github.com/sanity-io/sanity-plugin-media/commit/3e7487c4d38d3ebb59c772c46d4d2b3fa60fb3d2))
- handle styled-components attribute warnings ([25e4ed3](https://github.com/sanity-io/sanity-plugin-media/commit/25e4ed3402cd7e34d417431b92f1e8ec60474003))

## [3.0.0](https://github.com/sanity-io/sanity-plugin-media/compare/v2.4.2...v3.0.0) (2025-03-07)

### ⚠ BREAKING CHANGES

- add react 19 support (#243)

### Features

- add react 19 support ([#243](https://github.com/sanity-io/sanity-plugin-media/issues/243)) ([1e26560](https://github.com/sanity-io/sanity-plugin-media/commit/1e265609c3c59a891b55c202aa97c7a40be030f2))

## [2.4.2](https://github.com/sanity-io/sanity-plugin-media/compare/v2.4.1...v2.4.2) (2025-03-07)

### Bug Fixes

- **deps:** update redux ([#237](https://github.com/sanity-io/sanity-plugin-media/issues/237)) ([97a1ccc](https://github.com/sanity-io/sanity-plugin-media/commit/97a1cccdac23290748bcbba245ed519927a72260))
- remove `useColorScheme()` deprecation warning ([3f15058](https://github.com/sanity-io/sanity-plugin-media/commit/3f150586c161c10142e0d0c132d9839b50986f9c))

## [2.4.1](https://github.com/sanity-io/sanity-plugin-media/compare/v2.4.0...v2.4.1) (2025-03-07)

### Bug Fixes

- export typings correctly ([b850424](https://github.com/sanity-io/sanity-plugin-media/commit/b85042463e56bcec0d44c625e8eeeb85414231fc))

## [2.4.0](https://github.com/sanity-io/sanity-plugin-media/compare/v2.3.2...v2.4.0) (2025-03-07)

### Features

- add \_\_internalApplicationType to tool spec ([#235](https://github.com/sanity-io/sanity-plugin-media/issues/235)) ([602145b](https://github.com/sanity-io/sanity-plugin-media/commit/602145b65746fecdd43aee8191bb544fbe209d32))

### Bug Fixes

- stop inlining `@sanity/icons`, `@sanity/color` ([592cd93](https://github.com/sanity-io/sanity-plugin-media/commit/592cd9374a1df04f38ea60c7fd20fba97e2da7ea))

## [2.3.2](https://github.com/sanity-io/sanity-plugin-media/compare/v2.3.1...v2.3.2) (2024-07-22)

### Bug Fixes

- **docs:** readme for creditLine and maximumUploadSize ([1b4ac30](https://github.com/sanity-io/sanity-plugin-media/commit/1b4ac30df4e5ae4acbe78352b60ab1a78fbf6a9a))

## [2.3.1](https://github.com/sanity-io/sanity-plugin-media/compare/v2.3.0...v2.3.1) (2024-07-19)

### Bug Fixes

- add a layout component to provide tool options ([1512fba](https://github.com/sanity-io/sanity-plugin-media/commit/1512fbac94c8e3f77ed5394a1b14ac3c97b75aff))

## [2.3.0](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.5...v2.3.0) (2024-07-16)

### Features

- [#203](https://github.com/sanity-io/sanity-plugin-media/issues/203) allow users to specify maximum upload size ([ae2bcd8](https://github.com/sanity-io/sanity-plugin-media/commit/ae2bcd8e706bb465500a552ad18fcb29cebb0719))

## [2.2.5](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.4...v2.2.5) (2024-01-12)

### Bug Fixes

- **deps:** bump @sanity/ui, widen peer dependency range ([a6c8982](https://github.com/sanity-io/sanity-plugin-media/commit/a6c898244a2f8311cf0c1b08cd13988f98226036))
- **deps:** widen styled-components peer dependency range ([8a81bb1](https://github.com/sanity-io/sanity-plugin-media/commit/8a81bb1153b726fc454d8718670ad985bf266dba))

## [2.2.4](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.3...v2.2.4) (2023-10-27)

### Bug Fixes

- add dist to exported files ([#193](https://github.com/sanity-io/sanity-plugin-media/issues/193)) ([1db113b](https://github.com/sanity-io/sanity-plugin-media/commit/1db113bf07ad0ca3254293fae8beb16bb95e70a0))

## [2.2.3](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.2...v2.2.3) (2023-10-27)

### Bug Fixes

- update pkg-utils and export config ([#192](https://github.com/sanity-io/sanity-plugin-media/issues/192)) ([cdc8b2c](https://github.com/sanity-io/sanity-plugin-media/commit/cdc8b2cd8995b6c2e115912ecf7aca7da5ee9fc5))

## [2.2.2](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.1...v2.2.2) (2023-07-26)

### Bug Fixes

- display color scheme-specific styles ([f6e58fe](https://github.com/sanity-io/sanity-plugin-media/commit/f6e58fe609920c690d1e6211eeca1383195e7609))
- increase default pageSize to 100 ([b7b08f3](https://github.com/sanity-io/sanity-plugin-media/commit/b7b08f38fbc7ce677f0e6e85c2ab4d306077150d))
- prevent TypeError when deleting assets in table view ([a86764c](https://github.com/sanity-io/sanity-plugin-media/commit/a86764cd61d789713bf11cc6199ef6bc04e34ba8))

## [2.2.1](https://github.com/sanity-io/sanity-plugin-media/compare/v2.2.0...v2.2.1) (2023-07-07)

### Bug Fixes

- **deps:** update dependency filesize to v9 ([#160](https://github.com/sanity-io/sanity-plugin-media/issues/160)) ([476a413](https://github.com/sanity-io/sanity-plugin-media/commit/476a41388a0ed480074ef4d368cd3d6acf5178a3))
- **deps:** update dependency groq to v3 ([#161](https://github.com/sanity-io/sanity-plugin-media/issues/161)) ([92e94c0](https://github.com/sanity-io/sanity-plugin-media/commit/92e94c001fa38dc33a1608c64759c5dcfc123b30))
- ensure asset description textarea is connected to react-hook-form ([a5b69be](https://github.com/sanity-io/sanity-plugin-media/commit/a5b69bee94356b6600c5954a7051e594a1d39411))

## [2.2.0](https://github.com/sanity-io/sanity-plugin-media/compare/v2.1.1...v2.2.0) (2023-07-05)

### Features

- add reference count to asset list ([#148](https://github.com/sanity-io/sanity-plugin-media/issues/148)) ([c12d1e5](https://github.com/sanity-io/sanity-plugin-media/commit/c12d1e56758efab3d5722c70817753bccb1d5df0))

## [2.1.1](https://github.com/sanity-io/sanity-plugin-media/compare/v2.1.0...v2.1.1) (2023-07-05)

### Bug Fixes

- update react-hook-form, use zod for schema validation, drop legacy-peer-deps npmrc ([cc982bb](https://github.com/sanity-io/sanity-plugin-media/commit/cc982bbd193b3436d60dd0d48a7411d9c865bf11))

## [2.1.0](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.6...v2.1.0) (2023-07-03)

### Features

- add support for multiple tags ([5f5bea8](https://github.com/sanity-io/sanity-plugin-media/commit/5f5bea828abe2867c9273e57bbeca351825cec9f))

## [2.0.6](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.5...v2.0.6) (2023-07-03)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#149](https://github.com/sanity-io/sanity-plugin-media/issues/149)) ([d7943e8](https://github.com/sanity-io/sanity-plugin-media/commit/d7943e821b1b987b5eda5165387af59461345558))
- ensure popovers display correctly when the plugin is invoked via an image input ([0d92ab9](https://github.com/sanity-io/sanity-plugin-media/commit/0d92ab90f1e7231d8867234c2489aaa7533fdb07))
- force overflow-y scroll to prevent grid offset on mount ([804e125](https://github.com/sanity-io/sanity-plugin-media/commit/804e12598d00688a99d4f8aa5e934a643008eaeb))
- prevent tag panel title from collapsing on small viewports ([a415924](https://github.com/sanity-io/sanity-plugin-media/commit/a41592412754078dce14db23e0d33d9035c4b346))
- suppress redux-toolkit $CombinedState errors ([b7c6fd1](https://github.com/sanity-io/sanity-plugin-media/commit/b7c6fd13536c60b848f01875650d7fe722a7b0ee))
- use tooltip portals, remove cancel upload button tooltips until portal issues are fixed in ui ([ea549e1](https://github.com/sanity-io/sanity-plugin-media/commit/ea549e1b563566c1361e30fddc8e7c48275dcc15))

## [2.0.5](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.4...v2.0.5) (2023-02-03)

### Bug Fixes

- prevent removal of last character on no filename extension ([#120](https://github.com/sanity-io/sanity-plugin-media/issues/120)) ([3c0db14](https://github.com/sanity-io/sanity-plugin-media/commit/3c0db1428d1995cd22daaf56d16dfdaaf989ab69))

## [2.0.4](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.3...v2.0.4) (2023-01-21)

### Bug Fixes

- **deps:** upgrade sanity, rxjs and redux observable ([#113](https://github.com/sanity-io/sanity-plugin-media/issues/113)) ([3c10149](https://github.com/sanity-io/sanity-plugin-media/commit/3c101498c4145b94d41ed9bd54814b5a401258c5))

## [2.0.3](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.2...v2.0.3) (2023-01-18)

### Bug Fixes

- **docs:** install version ([a00d64f](https://github.com/sanity-io/sanity-plugin-media/commit/a00d64fb08828e8222fce061cb47d6adf789d522))

## [2.0.2](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.1...v2.0.2) (2022-11-25)

### Bug Fixes

- **deps:** bump ([ed758ee](https://github.com/sanity-io/sanity-plugin-media/commit/ed758eef2a58fde92d8b451630388c52ccb37316))

## [2.0.1](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.0...v2.0.1) (2022-11-25)

### Bug Fixes

- **deps:** 3.0.0-rc.3 ([c823c5a](https://github.com/sanity-io/sanity-plugin-media/commit/c823c5a27eec30679e0aab7f9d2b2b6a5d9cd105))
- renamed import ([8f81da7](https://github.com/sanity-io/sanity-plugin-media/commit/8f81da7590020ab91e41daafdb133bdd870d5fd2))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-media/compare/v1.4.13...v2.0.0) (2022-11-17)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2
- initial studio v3 version

### Features

- initial Sanity Studio v3 release ([8f6dd55](https://github.com/sanity-io/sanity-plugin-media/commit/8f6dd5561a9c811b21263b574104f9c89cc8fb36))
- initial studio v3 version ([beb5531](https://github.com/sanity-io/sanity-plugin-media/commit/beb55317235792c7337e9dbfc8c3ffe4f88ff5e5))

### Bug Fixes

- apply upstream v2-studio fixes, add semver automation workflow ([100f3eb](https://github.com/sanity-io/sanity-plugin-media/commit/100f3eb226e80d8eef81dae1dc1c688d1ceab797)), closes [#88](https://github.com/sanity-io/sanity-plugin-media/issues/88) [#50](https://github.com/sanity-io/sanity-plugin-media/issues/50) [#57](https://github.com/sanity-io/sanity-plugin-media/issues/57) [#82](https://github.com/sanity-io/sanity-plugin-media/issues/82)
- correctly infer filename from files containing uppercase extensions, tweak upload card layout ([1e96b79](https://github.com/sanity-io/sanity-plugin-media/commit/1e96b79d2bbec456fac9c39b072a487eef9932ad))
- **deps:** compiled for sanity 3.0.0-rc.0 ([20466ab](https://github.com/sanity-io/sanity-plugin-media/commit/20466abce56aae41d0406f4fa7d817a927c741e8))
- **deps:** dev-preview.21 ([4f9588a](https://github.com/sanity-io/sanity-plugin-media/commit/4f9588addd4828c5d9beb7457a2437bcb25c464c))
- initial v3 work ([4517bb5](https://github.com/sanity-io/sanity-plugin-media/commit/4517bb532b60c42eb9058887d206969b23191373))
- re-enable references tab panel ([ac698b3](https://github.com/sanity-io/sanity-plugin-media/commit/ac698b3a74be31774914c7f68981485826a67807))

## [2.0.0-v3-studio.3](https://github.com/sanity-io/sanity-plugin-media/compare/v2.0.0-v3-studio.2...v2.0.0-v3-studio.3) (2022-11-07)

### Bug Fixes

- **deps:** compiled for sanity 3.0.0-rc.0 ([20466ab](https://github.com/sanity-io/sanity-plugin-media/commit/20466abce56aae41d0406f4fa7d817a927c741e8))

## [2.0.0-v3-studio.2](https://github.com/robinpyon/sanity-plugin-media/compare/v2.0.0-v3-studio.1...v2.0.0-v3-studio.2) (2022-10-07)

### Bug Fixes

- **deps:** dev-preview.21 ([4f9588a](https://github.com/robinpyon/sanity-plugin-media/commit/4f9588addd4828c5d9beb7457a2437bcb25c464c))

## [2.0.0-v3-studio.1](https://github.com/robinpyon/sanity-plugin-media/compare/v1.4.8...v2.0.0-v3-studio.1) (2022-10-06)

### Bug Fixes

- apply upstream v2-studio fixes, add semver automation workflow ([100f3eb](https://github.com/robinpyon/sanity-plugin-media/commit/100f3eb226e80d8eef81dae1dc1c688d1ceab797)), closes [#88](https://github.com/robinpyon/sanity-plugin-media/issues/88) [#50](https://github.com/robinpyon/sanity-plugin-media/issues/50) [#57](https://github.com/robinpyon/sanity-plugin-media/issues/57) [#82](https://github.com/robinpyon/sanity-plugin-media/issues/82)
- initial v3 work ([4517bb5](https://github.com/robinpyon/sanity-plugin-media/commit/4517bb532b60c42eb9058887d206969b23191373))
- re-enable references tab panel ([ac698b3](https://github.com/robinpyon/sanity-plugin-media/commit/ac698b3a74be31774914c7f68981485826a67807))
- remove rxjs and @sanity/client from peerDependencies ([b4df1f5](https://github.com/robinpyon/sanity-plugin-media/commit/b4df1f5ba067ff0e28dda08d376b03d444967d68))

### Reverts

- Revert "fix: flatten blob gen + upload actions to ensure null blobs correctly throw errors and bubble up" ([7a387c4](https://github.com/robinpyon/sanity-plugin-media/commit/7a387c43c7a6701a9c3e7876d189722e03161e17))
