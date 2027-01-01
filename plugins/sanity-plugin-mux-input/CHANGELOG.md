# sanity-plugin-mux-input

## 6.0.6

### Patch Changes

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update the `@videojs/*` packages to `^10.10.0`, `iso-639-1` to `^3.1.7` and `jsonwebtoken-esm` to v2

## 6.0.5

### Patch Changes

- [#2638](https://github.com/sanity-io/plugins/pull/2638) [`a2bd4be`](https://github.com/sanity-io/plugins/commit/a2bd4be222bd6cb5df910de2a26d013500fff03c) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Fix the field crashing with "Cannot read properties of undefined (reading 'name')" in Studio v7 when picking a file with the **Upload** button. It happened in Chrome and Safari, the first time the upload dialog opened after loading the page.

## 6.0.4

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 6.0.3

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 6.0.2

### Patch Changes

- [#2546](https://github.com/sanity-io/plugins/pull/2546) [`b0fab89`](https://github.com/sanity-io/plugins/commit/b0fab8925467d440ed345ed917bf00bb62969951) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(typegen): 🤖 ✨

- [#2332](https://github.com/sanity-io/plugins/pull/2332) [`9d8b29f`](https://github.com/sanity-io/plugins/commit/9d8b29f44e9dad4c8f5a48b09810e8c7a81c9f4d) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `use-device-pixel-ratio` dependency. The thumbnail dialog reads `devicePixelRatio` directly, rounded down and capped at 2 as before.

## 6.0.1

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

## 6.0.0

### Major Changes

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).

### Patch Changes

- [#2327](https://github.com/sanity-io/plugins/pull/2327) [`afbf4d7`](https://github.com/sanity-io/plugins/commit/afbf4d74654a4b424bfacbca06e9ecc5a05f8e49) Thanks [@spuppo-mux](https://github.com/spuppo-mux)! - The video and audio cards in the Videos tool now play with compact controls (play/pause, the current time, which switches to the remaining time on click, a thin timeline that shows video chapters, with a hover preview of the thumbnail, chapter title and time, and mute with a volume slider on hover) so the controls no longer cover most of the preview or crowd the timeline. Playback errors show over the card until dismissed. The asset details dialog and the input field keep the full player. The play button shown over thumbnails before playback now uses the Video.js icon and control styling. Audio cards keep the same height as video cards and show the audio file icon in the middle of the card, and clicking an audio card plays or pauses it like a video card.

## 5.4.3

### Patch Changes

- [#2412](https://github.com/sanity-io/plugins/pull/2412) [`eb06617`](https://github.com/sanity-io/plugins/commit/eb0661721b7740217e4bd7ea8d38a650ff1d398d) Thanks [@stipsan](https://github.com/stipsan)! - The Mux video input and the Videos tool now load on demand with their own loading states, so the Studio internals they use are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency instead of a dev dependency.

## 5.4.2

### Patch Changes

- [#2329](https://github.com/sanity-io/plugins/pull/2329) [`7196cfd`](https://github.com/sanity-io/plugins/commit/7196cfd77c865559eba3f5a64882b727b51f6844) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Remove the `type-fest` dependency. It was only used for the `PartialDeep` type of `VideoAssetDocument['data']`, which is now defined locally.

## 5.4.1

### Patch Changes

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/icons to ^5.4.0

- [#2353](https://github.com/sanity-io/plugins/pull/2353) [`0df373a`](https://github.com/sanity-io/plugins/commit/0df373a0282640aae374440eeab0d2391183ae3e) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.14

## 5.4.0

### Minor Changes

- [#2322](https://github.com/sanity-io/plugins/pull/2322) [`39e599a`](https://github.com/sanity-io/plugins/commit/39e599a4bd3d99df3783d0c1e58c14bf02ff0032) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Run Mux Robots on the v1 API. New jobs and directive runs use v1, and jobs and directive runs Robots v0 created, before the upgrade or from v0 directives attached to uploads, are still read on v0, so their outputs keep reaching the video document. **Analyze structure** replaces **Find scenes**, which v1 doesn't have: one run returns a title, summary, tags, chapters, scenes and key moments, also on audio-only videos, and **Apply summary** uses the newest of it and Summarize. **Translate captions** and **Translate audio** can name the new track, and **Translate audio** can also add the dub's subtitles. **Captions to read** lists the video's own caption languages, since v1 reads only an exact language match. **Moderate** also moderates what is said in the captions by default, as Robots v1 does, and can be limited to the sampled frames. **Edit captions** replaces the original track and keeps its name by default, or keeps the original under a new name for the edited track. Key moment lengths are set in seconds. Jobs Mux deleted after 30 days are marked as such, and their output shows what the video document kept. Directives made with Robots v0 can't be run from the Studio, and the Robots panel and upload dialog say which configured ones to replace with a v1 copy. Requires the Mux proxy with Robots v1 routes. Upgrade every Studio that uses the same dataset: older versions can't read the v1 jobs this one starts, and drop the stored Analyze structure result when they store a newer Summarize or Moderate result.

### Patch Changes

- [#2322](https://github.com/sanity-io/plugins/pull/2322) [`2801b4b`](https://github.com/sanity-io/plugins/commit/2801b4b47c0bf2536688a4897e8dcec702c97143) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Fix the video player flooding the network with requests, and stalling, when a new caption or audio track becomes ready while it is open

- [#2322](https://github.com/sanity-io/plugins/pull/2322) [`bd29ac5`](https://github.com/sanity-io/plugins/commit/bd29ac5645c360fa8a1412978525eeb59c4786c6) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Cancelling an upload also cancels it in Mux, and an upload whose status can't be read stops checking it

## 5.3.1

### Patch Changes

- [#2318](https://github.com/sanity-io/plugins/pull/2318) [`95b1ef7`](https://github.com/sanity-io/plugins/commit/95b1ef79e5b1118ea00913cdefa53a77377109e5) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Fix importing the plugin under Node ESM (for example a Studio embedded in Next.js, or Node scripts that load `sanity.config.ts`), which crashed with "Named export 'compact' not found". The plugin no longer depends on `lodash`, and imports `use-error-boundary` in a way that works for its CommonJS build.

## 5.3.0

### Minor Changes

- [#2307](https://github.com/sanity-io/plugins/pull/2307) [`1588a80`](https://github.com/sanity-io/plugins/commit/1588a80e9905ed91acafc1583ff12f5bae5325c0) Thanks [@javierarams](https://github.com/javierarams)! - Play videos in the Studio with Video.js instead of Mux Player. The player keeps signed and DRM playback, the poster, storyboard previews on the time slider, audio-only assets, the `hlsConfig` option and Mux Data monitoring. Signed assets now sign storyboards with their own `s` token, as Mux requires.

### Patch Changes

- [#2299](https://github.com/sanity-io/plugins/pull/2299) [`afd1a60`](https://github.com/sanity-io/plugins/commit/afd1a601c29b14b3323e39e38a4640f1725cb543) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Update tsdown and @tsdown/css to ^0.23.5

## 5.2.2

### Patch Changes

- [#2266](https://github.com/sanity-io/plugins/pull/2266) [`d248f51`](https://github.com/sanity-io/plugins/commit/d248f5156643931e418a6fd87f0ac5df94b6d539) Thanks [@eeeurico](https://github.com/eeeurico)! - Keep the uploaded file's name as the video's `filename`, so new uploads are no longer listed under a slice of their Mux asset ID

## 5.2.1

### Patch Changes

- [#2074](https://github.com/sanity-io/plugins/pull/2074) [`1494069`](https://github.com/sanity-io/plugins/commit/149406933b6527438d85a79ee90df6a9ef74eec5) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Show the video poster with a play button in the input and only mount the Mux player when the editor clicks it, so opening forms with several video fields no longer freezes Safari

## 5.2.0

### Minor Changes

- [#2143](https://github.com/sanity-io/plugins/pull/2143) [`b8dd2cd`](https://github.com/sanity-io/plugins/commit/b8dd2cdc4343dbeb1018e650a27bfa738c2c3d27) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Attach Mux Robots directives to every upload with `defaultDirectiveIds` and run a directive on a video from its Robots panel. The upload dialog shows the directives that will run, or how to set them up when none are configured

- [#2143](https://github.com/sanity-io/plugins/pull/2143) [`b8dd2cd`](https://github.com/sanity-io/plugins/commit/b8dd2cdc4343dbeb1018e650a27bfa738c2c3d27) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Run Mux Robots workflows from the Studio: open Robots from a video's menu or from its tab in the Videos tool to run any of the twelve workflows, follow and cancel jobs, and read their outputs. Every job on the video and the newest summarize and moderate outputs are recorded on the `mux.videoAsset` document, and **Apply summary** copies the summary's title, description and tags into the document that holds the video, after a preview. Only administrators can run Robots by default; set `allowedRolesForRobots` to choose the roles. Chapters tracks are now listed apart from captions and no longer count as captions.

### Patch Changes

- [#2209](https://github.com/sanity-io/plugins/pull/2209) [`19e2fca`](https://github.com/sanity-io/plugins/commit/19e2fca5f1fb6e5d42cdc5c40c6109b2b688f659) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^7.1.0

- [#2143](https://github.com/sanity-io/plugins/pull/2143) [`b8dd2cd`](https://github.com/sanity-io/plugins/commit/b8dd2cdc4343dbeb1018e650a27bfa738c2c3d27) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - The Studio player picks up new caption and audio tracks without a page refresh, and a signed video no longer reloads when an unrelated field of its document changes. A video without playback IDs can get a new one from its player instead of showing a bare error, and resyncing a video now also points `playbackId` at a playback ID the asset still has.

- [#2143](https://github.com/sanity-io/plugins/pull/2143) [`b8dd2cd`](https://github.com/sanity-io/plugins/commit/b8dd2cdc4343dbeb1018e650a27bfa738c2c3d27) Thanks [@R-Delfino95](https://github.com/R-Delfino95)! - Update the video document in place when a file upload finishes, instead of replacing it, so fields written in the meantime are kept

## 5.1.3

### Patch Changes

- [#2158](https://github.com/sanity-io/plugins/pull/2158) [`53590bf`](https://github.com/sanity-io/plugins/commit/53590bff68d6c255b19a464cd18bcc2ec2d594de) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @mux/mux-player-react to ^3.14.0

- [#2192](https://github.com/sanity-io/plugins/pull/2192) [`3f25bda`](https://github.com/sanity-io/plugins/commit/3f25bda6bf711cae4a4f4393f664551bbd5e93f3) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.5

## 5.1.2

### Patch Changes

- [#2157](https://github.com/sanity-io/plugins/pull/2157) [`22cddf3`](https://github.com/sanity-io/plugins/commit/22cddf3e3d83a1901e1a148e7dbadbabbe62b3ab) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @mux/mux-player to ^3.14.0

- [#2150](https://github.com/sanity-io/plugins/pull/2150) [`9a107b5`](https://github.com/sanity-io/plugins/commit/9a107b5085be23d0d0fd6531fe2dac16108f6f22) Thanks [@stipsan](https://github.com/stipsan)! - Update `react-rx` to v7. The document list preview now renders its loading placeholder on the first paint and subscribes to the preview state once mounted, matching the Studio's own pane item preview. `react-rx` v7 requires React `^19.2` (already required) and declares Node `>=22.12`.

- [#2163](https://github.com/sanity-io/plugins/pull/2163) [`2611f2a`](https://github.com/sanity-io/plugins/commit/2611f2a8fdf07f424f75616bb29886c5fb4b6d30) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update dependency @sanity/ui to ^4.4.4

## 5.1.1

### Patch Changes

- [#1988](https://github.com/sanity-io/plugins/pull/1988) [`f8a6342`](https://github.com/sanity-io/plugins/commit/f8a634255e429e39767c4f5a355df0acd58a3f59) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency oxc-transform-react to ^0.153.0

## 5.1.0

### Minor Changes

- [#2085](https://github.com/sanity-io/plugins/pull/2085) [`3a5e335`](https://github.com/sanity-io/plugins/commit/3a5e335238844f54058973dba4bea87e4fdd8707) Thanks [@sjelfull](https://github.com/sjelfull)! - Add the `muxApiHost` option. It sends only Mux addon requests to a different host, for example a local development server. Other Studio requests do not change.

## 5.0.13

### Patch Changes

- [#2046](https://github.com/sanity-io/plugins/pull/2046) [`546e3a9`](https://github.com/sanity-io/plugins/commit/546e3a9477c99d9e54ddaf7bcdcca67cf66e0420) Thanks [@stipsan](https://github.com/stipsan)! - Raise the minimum versions of the `@sanity/ui` (4.2.7), `@sanity/icons` (5.2.2) and `motion` (13.4.4) dependencies the plugin uses

## 5.0.12

### Patch Changes

- [#1928](https://github.com/sanity-io/plugins/pull/1928) [`3195e01`](https://github.com/sanity-io/plugins/commit/3195e01b3adffe32e03cb0d65da00b091e18ce89) Thanks [@stipsan](https://github.com/stipsan)! - Compile React Compiler memoization with the native oxc transform (`reactCompiler: {transform: 'oxc'}` from `@sanity/tsdown-config` 0.26, backed by `oxc-transform-react`) instead of `babel-plugin-react-compiler`

## 5.0.11

### Patch Changes

- [#1878](https://github.com/sanity-io/plugins/pull/1878) [`c30892f`](https://github.com/sanity-io/plugins/commit/c30892f91ce0e048dae59c395b998dddcc843b43) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency styled-components to ^6.5.3

- [#1856](https://github.com/sanity-io/plugins/pull/1856) [`0c770b1`](https://github.com/sanity-io/plugins/commit/0c770b110f816f97b9c766b985d52e97918a82ac) Thanks [@stipsan](https://github.com/stipsan)! - Replace deprecated Sanity UI, React, and RxJS APIs (`space` → `gap`, `useRelativeTime` with `useTemporalPhrase`, `throwError` factory). Remaining theme v1 focus-ring usage is deferred with targeted lint disables.

- [#1926](https://github.com/sanity-io/plugins/pull/1926) [`f485d93`](https://github.com/sanity-io/plugins/commit/f485d934bfcb46ac873c66c6332d760815d797dd) Thanks [@stipsan](https://github.com/stipsan)! - Suppress new oxlint React Compiler rule violations, pending fixes in a follow-up

- [#1922](https://github.com/sanity-io/plugins/pull/1922) [`22c8082`](https://github.com/sanity-io/plugins/commit/22c8082f6ecc377dd1978267d849113cd2477b49) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/client` to v8

## 5.0.10

### Patch Changes

- [#1887](https://github.com/sanity-io/plugins/pull/1887) [`f981253`](https://github.com/sanity-io/plugins/commit/f9812531f84d1422fd50151f9f3ddb0ffacbc500) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency swr to ^2.5.0

- [#1881](https://github.com/sanity-io/plugins/pull/1881) [`440c499`](https://github.com/sanity-io/plugins/commit/440c4997cb74daab0e375519275f42a234f8a76e) Thanks [@stipsan](https://github.com/stipsan)! - Update @sanity/client to ^7.26.2 and @sanity/ui to ^4.0.1

## 5.0.9

### Patch Changes

- [#1793](https://github.com/sanity-io/plugins/pull/1793) [`0650099`](https://github.com/sanity-io/plugins/commit/0650099886e58486f958b7d5318333bba5b7aff8) Thanks [@stipsan](https://github.com/stipsan)! - upgrade to `@sanity/ui` v4

## 5.0.8

### Patch Changes

- [#1792](https://github.com/sanity-io/plugins/pull/1792) [`c61bb44`](https://github.com/sanity-io/plugins/commit/c61bb4444b326668e03a4d83a9853bec7a638d15) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^4.2.5

## 5.0.7

### Patch Changes

- [#1751](https://github.com/sanity-io/plugins/pull/1751) [`b065f3d`](https://github.com/sanity-io/plugins/commit/b065f3dec7b675616043fe6308ab4e8228b12f26) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @mux/mux-player to ^3.13.2

- [#1752](https://github.com/sanity-io/plugins/pull/1752) [`1097877`](https://github.com/sanity-io/plugins/commit/1097877c0640bfa6b9b541192677a844ab270426) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency @mux/mux-player-react to ^3.13.2

## 5.0.6

### Patch Changes

- [#1702](https://github.com/sanity-io/plugins/pull/1702) [`2a3a7ea`](https://github.com/sanity-io/plugins/commit/2a3a7eab8616981991e4a0b345ebe866a5fec8df) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/ui` dependency to ^3.4.3.

- [#1707](https://github.com/sanity-io/plugins/pull/1707) [`5eb902e`](https://github.com/sanity-io/plugins/commit/5eb902e0bca64962bd284c7675e9e9704ea372bd) Thanks [@stipsan](https://github.com/stipsan)! - Update oxlint suppressions for React Compiler and exhaustive-deps compatibility

## 5.0.5

### Patch Changes

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/icons` dependency to the latest catalog version.

- [#1684](https://github.com/sanity-io/plugins/pull/1684) [`4ea0d1f`](https://github.com/sanity-io/plugins/commit/4ea0d1fd2eeb05b80f38e11aa17ca29390115999) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - Update `@sanity/ui` dependency to the latest catalog version.

## 5.0.4

### Patch Changes

- [#1622](https://github.com/sanity-io/plugins/pull/1622) [`6fe3c11`](https://github.com/sanity-io/plugins/commit/6fe3c11e32b8187a19fbdc333e4a8b159fe5a616) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.9

## 5.0.3

### Patch Changes

- [#1596](https://github.com/sanity-io/plugins/pull/1596) [`f06fd76`](https://github.com/sanity-io/plugins/commit/f06fd767531740a09a5755f41fa1d3d42da202ae) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.8

## 5.0.2

### Patch Changes

- [#1571](https://github.com/sanity-io/plugins/pull/1571) [`52975b2`](https://github.com/sanity-io/plugins/commit/52975b2f0d4ea5086c800b2ce16190b862284a95) Thanks [@stipsan](https://github.com/stipsan)! - fix(deps): update tsdown to ^0.22.7 and @sanity/tsdown-config to ^0.14.0

## 5.0.1

### Patch Changes

- [#1562](https://github.com/sanity-io/plugins/pull/1562) [`aa53df6`](https://github.com/sanity-io/plugins/commit/aa53df60e10f50db8d1a3a5f12ebb5b2ba8e8799) Thanks [@stipsan](https://github.com/stipsan)! - Align the `styled-components` peer dependency range with the shared `peer` catalog (`^6.1`, the range Sanity Studio v5+ already requires)

## 5.0.0

### Major Changes

- [#1560](https://github.com/sanity-io/plugins/pull/1560) [`c270307`](https://github.com/sanity-io/plugins/commit/c270307ace6fa6fd0bb615aa68352ed6fd3d7a52) Thanks [@stipsan](https://github.com/stipsan)! - Enable React Compiler

  The package is now built with React Compiler targeting React 19, so published components are memoized automatically. As a result the `react` peer dependency is tightened from `^18.3 || ^19` to `^19.2`, since the compiled output relies on `react/compiler-runtime`. In practice this doesn't drop any supported setup: the `sanity` peer dependency (`^5 || ^6.0.0-0`) already requires React 19.2.

## 4.1.9

### Patch Changes

- [#1555](https://github.com/sanity-io/plugins/pull/1555) [`5ade159`](https://github.com/sanity-io/plugins/commit/5ade159d97951a87867d225b72d6008cdc5e7fd6) Thanks [@stipsan](https://github.com/stipsan)! - Render document previews in the video references list with `IntentLink` passed directly to `PreviewCard`'s `as` prop, instead of recreating a wrapper link component on every render. This preserves the card's styling and focus ring on the rendered link and avoids unnecessary remounts.

## 4.1.8

### Patch Changes

- [#1519](https://github.com/sanity-io/plugins/pull/1519) [`a11d511`](https://github.com/sanity-io/plugins/commit/a11d511b371b332adc08197711583951eb294166) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency tsdown to ^0.22.5

- [#1541](https://github.com/sanity-io/plugins/pull/1541) [`9fd850d`](https://github.com/sanity-io/plugins/commit/9fd850d93e55a31691d10c8f2dc22619edd90cb2) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency iso-639-1 to ^3.1.6

## 4.1.7

### Patch Changes

- [#1493](https://github.com/sanity-io/plugins/pull/1493) [`1a6465d`](https://github.com/sanity-io/plugins/commit/1a6465d2548e8fe8b034f58b89a905a6ad74bd3a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency react-rx to ^4.2.3

## 4.1.6

### Patch Changes

- [#1476](https://github.com/sanity-io/plugins/pull/1476) [`b8bc962`](https://github.com/sanity-io/plugins/commit/b8bc96275b26a3d219a55cd22e3d29b27e331e11) Thanks [@stipsan](https://github.com/stipsan)! - Remove redundant type assertions in the uploader components (internal refactor, no API change)

## 4.1.5

### Patch Changes

- [#1491](https://github.com/sanity-io/plugins/pull/1491) [`2361892`](https://github.com/sanity-io/plugins/commit/236189294b6408c9bced43765e53cf26a11a0e66) Thanks [@stipsan](https://github.com/stipsan)! - Build with `tsdown` instead of `@sanity/pkg-utils`. Internal build-tooling change only, with no intended changes to the public API or runtime behavior. The `process.env.PKG_VERSION` constant is still replaced with the package version at build time.

## 4.1.4

### Patch Changes

- [#1460](https://github.com/sanity-io/plugins/pull/1460) [`f50f060`](https://github.com/sanity-io/plugins/commit/f50f0605968e5cec4f23f5f3455abe5c8ddda23c) Thanks [@stipsan](https://github.com/stipsan)! - Regenerate TypeScript declaration output: `isolatedDeclarations` is no longer used and declarations are now generated with tsgo (`@typescript/native-preview`). Internal build-tooling change only, with no runtime behavior or public API changes.

## 4.1.3

### Patch Changes

- [#1481](https://github.com/sanity-io/plugins/pull/1481) [`0eae652`](https://github.com/sanity-io/plugins/commit/0eae652abea74fd63af2d334707afc8ecd4eb15a) Thanks [@stipsan](https://github.com/stipsan)! - Upgrade `@sanity/pkg-utils` to `^10.9.0`, enabling tree-shaking of unused `styled-components` in the published bundle. Tagged template literals are now transpiled to plain call expressions during build, so bundlers can drop styled components this plugin exports but the app doesn't use, reducing bundle size.

## 4.1.2

### Patch Changes

- [#1474](https://github.com/sanity-io/plugins/pull/1474) [`555ef6e`](https://github.com/sanity-io/plugins/commit/555ef6e1de0a3ae72bc584f5755c0bd325db1303) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency typescript to v6

- [#1471](https://github.com/sanity-io/plugins/pull/1471) [`52487d2`](https://github.com/sanity-io/plugins/commit/52487d208f11fe2a4ccb523fab9386f3fbdd5880) Thanks [@stipsan](https://github.com/stipsan)! - Update `@sanity/icons` to v4 and adopt its per-icon import paths for smaller bundles and faster treeshaking

## 4.1.1

### Patch Changes

- [#1363](https://github.com/sanity-io/plugins/pull/1363) [`f9acf7c`](https://github.com/sanity-io/plugins/commit/f9acf7c0599e63feb30509f7d42ff941a01e2d35) Thanks [@stipsan](https://github.com/stipsan)! - Replace `React.forwardRef` with the React 19 ref-as-prop pattern (internal refactor, no API change)

## 4.1.0

### Minor Changes

- [#1107](https://github.com/sanity-io/plugins/pull/1107) [`36b4d13`](https://github.com/sanity-io/plugins/commit/36b4d13477f6842aaaef2f6b58b70b339ef68bca) Thanks [@y-dpi](https://github.com/y-dpi), [@R-Delfino95](https://github.com/R-Delfino95)! - Add a "Mezzanine" action to enable and download a Mux asset's master-access file

  A new "Mezzanine" section is available in the asset details dialog (next to Captions) and in the player actions menu. It lets editors enable Mux's master access — the highest-quality, near-lossless source copy of the asset, meant for offline editing and archival rather than streaming (unlike the streamable MP4 static renditions). The same surface explains what it is (free, available for 24 hours) and lets the user enable, watch it prepare, and download it, and links to Mux's guide — there's no separate confirmation dialog.

  Enabling and status checks go through the Mux addon proxy (the same authentication as every other addon call), and the resulting `master` data is stored on the Sanity document — so the status is polled until ready (like captions) and is already present for assets imported from Mux. Because the Mux download URL is short-lived, the Download action re-fetches the asset first: if the file is still available it redirects to it, otherwise it prompts to enable it again.

### Patch Changes

- [#1425](https://github.com/sanity-io/plugins/pull/1425) [`99ac32f`](https://github.com/sanity-io/plugins/commit/99ac32f3eba211849e4813e296d75a634d28494f) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): update dependency swr to ^2.4.2

- [#1451](https://github.com/sanity-io/plugins/pull/1451) [`71f8620`](https://github.com/sanity-io/plugins/commit/71f8620ddb285f29a0d27ceb746c52cfb73acf8e) Thanks [@stipsan](https://github.com/stipsan)! - Move `react-is` from peerDependencies to dependencies to satisfy `@sanity/pkg-utils` validation

## 4.0.3

### Patch Changes

- [#1417](https://github.com/sanity-io/plugins/pull/1417) [`50df1f2`](https://github.com/sanity-io/plugins/commit/50df1f287debd7069531f4dcf8f23f740c487923) Thanks [@stipsan](https://github.com/stipsan)! - Remove incorrect `sideEffects: false` flag so consumer bundlers don't tree-shake modules with side effects

## 4.0.2

### Patch Changes

- [#1375](https://github.com/sanity-io/plugins/pull/1375) [`150147b`](https://github.com/sanity-io/plugins/commit/150147bb58b207060abb2a148237352abe0bb6fb) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update lodash monorepo

## 4.0.1

### Patch Changes

- [`cc31111`](https://github.com/sanity-io/plugins/commit/cc31111d34b128b130bf6223ab611cf1cc1a0344) Thanks [@stipsan](https://github.com/stipsan)! - Stop bundling `use-error-boundary` and treat it as an external dependency

## 4.0.0

### Major Changes

- [#1354](https://github.com/sanity-io/plugins/pull/1354) [`3217cf8`](https://github.com/sanity-io/plugins/commit/3217cf801b2e84f41336d6ffa097dd77289a0383) Thanks [@stipsan](https://github.com/stipsan)! - Drop the CommonJS build and require Sanity Studio v5 or v6

  The plugin is now published as ESM only and no longer ships a CommonJS (`require`) build. The `sanity` peer dependency is also tightened to `^5 || ^6.0.0-0`, dropping declared support for Studio v4. Sanity Studio v5+ is pure ESM and the supported Node.js versions handle `require(esm)`, so a separate CommonJS build is no longer needed and only risks two copies of the code ending up in the module tree.

### Patch Changes

- [#1353](https://github.com/sanity-io/plugins/pull/1353) [`5ff7063`](https://github.com/sanity-io/plugins/commit/5ff70639f75bce2a4d7ef88aa2ec03d82cae4acc) Thanks [@stipsan](https://github.com/stipsan)! - Remove the obsolete `@sanity/incompatible-plugin` Sanity Studio v2 compatibility shim (`sanity.json` and `v2-incompatible.js`)

- [#1352](https://github.com/sanity-io/plugins/pull/1352) [`2bae6e5`](https://github.com/sanity-io/plugins/commit/2bae6e5c958d7b90449a13a9ef57ea45f831a454) Thanks [@stipsan](https://github.com/stipsan)! - Remove `src` from the published `files` array; only the compiled `dist` output is published.

## 3.0.5

### Patch Changes

- [#1296](https://github.com/sanity-io/plugins/pull/1296) [`707f3e8`](https://github.com/sanity-io/plugins/commit/707f3e88c6c06b50823671565e46c059e682ac42) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @mux/mux-player to ^3.13.0

- [#1297](https://github.com/sanity-io/plugins/pull/1297) [`80c9178`](https://github.com/sanity-io/plugins/commit/80c917834aad7beca587112c9875cf020ce162c6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @mux/mux-player-react to ^3.13.0

- [#1298](https://github.com/sanity-io/plugins/pull/1298) [`50181c1`](https://github.com/sanity-io/plugins/commit/50181c19cbb99b0f9328849ec72c240c4e3b4ca6) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @mux/upchunk to ^3.5.0

- [#1302](https://github.com/sanity-io/plugins/pull/1302) [`1b8f676`](https://github.com/sanity-io/plugins/commit/1b8f676d02d7c491d0b08fd0b26037f13449a7d9) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/incompatible-plugin to ^1.0.5

- [#1304](https://github.com/sanity-io/plugins/pull/1304) [`5d2195a`](https://github.com/sanity-io/plugins/commit/5d2195a8b56b1907391a6bfb9cff9ca5448bc9dc) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/uuid to ^3.0.3

- [#1316](https://github.com/sanity-io/plugins/pull/1316) [`23fedb0`](https://github.com/sanity-io/plugins/commit/23fedb0870b98d9b01bf0cff73b35bbb93e52715) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency iso-639-1 to ^3.1.5

- [#1329](https://github.com/sanity-io/plugins/pull/1329) [`0d8d867`](https://github.com/sanity-io/plugins/commit/0d8d867fa51858233f086ae5fc85f6995ccd9dfd) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency swr to ^2.4.1

- [#1330](https://github.com/sanity-io/plugins/pull/1330) [`597037c`](https://github.com/sanity-io/plugins/commit/597037cc115b0b0c98fb5d2780abe211fcf549af) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency type-fest to ^4.41.0

- [#1342](https://github.com/sanity-io/plugins/pull/1342) [`9a60eae`](https://github.com/sanity-io/plugins/commit/9a60eae5de3cce25317b38c5d6fc070651a33c0d) Thanks [@stipsan](https://github.com/stipsan)! - Clean up unused internal files and exports now that the package is covered by knip.

- [#1347](https://github.com/sanity-io/plugins/pull/1347) [`fabdc72`](https://github.com/sanity-io/plugins/commit/fabdc726bb1c9abee0e16252422ebd27a3d8e428) Thanks [@stipsan](https://github.com/stipsan)! - Adopt the shared monorepo TypeScript and lint conventions (shared `@repo/tsconfig`, type-aware linting, styled-components Babel transform) and fix the type errors surfaced by the stricter config.

## 3.0.4

### Patch Changes

- [#1204](https://github.com/sanity-io/plugins/pull/1204) [`2625ff5`](https://github.com/sanity-io/plugins/commit/2625ff5f341d636886474a9e5a7a8c3e77c11280) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency react-rx to ^4.2.2

- [#1205](https://github.com/sanity-io/plugins/pull/1205) [`a0c60af`](https://github.com/sanity-io/plugins/commit/a0c60af8b19d67cf8c4caaf6d166ff906fc6f73e) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency rxjs to ^7.8.2

## 3.0.3

### Patch Changes

- [#1184](https://github.com/sanity-io/plugins/pull/1184) [`0e56680`](https://github.com/sanity-io/plugins/commit/0e56680d767d3c4974d1d2fe860d962e9953269d) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - fix(deps): Update dependency @sanity/icons to ^3.7.4

## 3.0.2

### Patch Changes

- [#1128](https://github.com/sanity-io/plugins/pull/1128) [`fd78991`](https://github.com/sanity-io/plugins/commit/fd7899182e4d591365ac77589113e2e41ad693c3) Thanks [@stipsan](https://github.com/stipsan)! - Migrate to ESM (`"type": "module"`) and upgrade `@sanity/pkg-utils` to v10, as required by `@sanity/plugin-kit`. The package still ships both ESM and CommonJS builds via the `exports` map, so consumers are unaffected.

## 3.0.1

### Patch Changes

- [#1024](https://github.com/sanity-io/plugins/pull/1024) [`985978b`](https://github.com/sanity-io/plugins/commit/985978b54c0028de549197006a0b9753e2e30be9) Thanks [@stipsan](https://github.com/stipsan), [@skogsmaskin](https://github.com/skogsmaskin), [@rexxars](https://github.com/rexxars), [@erikpena](https://github.com/erikpena), [@R-Delfino95](https://github.com/R-Delfino95), [@snorrees](https://github.com/snorrees), [@KimPaow](https://github.com/KimPaow), [@hdoro](https://github.com/hdoro), [@dylanjha](https://github.com/dylanjha), [@RitaDias](https://github.com/RitaDias), [@bjoerge](https://github.com/bjoerge), [@spuppo-mux](https://github.com/spuppo-mux), [@Pintorado](https://github.com/Pintorado), [@y-dpi](https://github.com/y-dpi), [@sgulseth](https://github.com/sgulseth), [@jonabc](https://github.com/jonabc), [@runeb](https://github.com/runeb), [@robinpyon](https://github.com/robinpyon), [@phmasek](https://github.com/phmasek), [@pedrobonamin](https://github.com/pedrobonamin), [@ottob](https://github.com/ottob), [@olivierverwoerd](https://github.com/olivierverwoerd), [@mariuslundgard](https://github.com/mariuslundgard), [@larixk](https://github.com/larixk), [@kmelve](https://github.com/kmelve), [@Jorflo](https://github.com/Jorflo), [@JesperBry](https://github.com/JesperBry), [@Jerricho93](https://github.com/Jerricho93), [@javangriff](https://github.com/javangriff), [@jaredsmith](https://github.com/jaredsmith), [@jakobsen](https://github.com/jakobsen), [@israelroldan](https://github.com/israelroldan), [@iJackWilson](https://github.com/iJackWilson), [@goellner](https://github.com/goellner), [@edwin-mejia](https://github.com/edwin-mejia), [@donalffons](https://github.com/donalffons), [@danilo-arioli](https://github.com/danilo-arioli), [@amazinglalu](https://github.com/amazinglalu)! - Move sanity-plugin-mux-input into the sanity-io/plugins monorepo

  No API or behavioral changes — this patch release verifies the plugin can be published from the monorepo. The only dependency change is that `@mux/mux-player` and `use-device-pixel-ratio` are now declared explicitly (they were already used at runtime, previously resolved transitively). Exports, peer dependencies, supported engines, and the dual CJS+ESM build output are unchanged. Adopting monorepo conventions (ESM-only build, React Compiler, lint fixes) will follow in subsequent releases.

## [3.0.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.19.1...v3.0.0) (2026-06-11)

### ⚠ BREAKING CHANGES

- `@sanity/ui` has been upgraded to v3, which is only
  compatible with Sanity Studio v4 and later. The `sanity` peer dependency
  is now `^4.0.0 || ^5.0.0 || ^6.0.0` and no longer allows Studio v3.
  If you are on Studio v3, stay on the v2 release line of this plugin.

- chore(deps): bump sanity and @sanity/vision dev dependencies to v6

Sanity v6 requires a `path` prop on `FormField`, so the standalone
plugin dialogs now pass an empty path. This is backwards compatible
with Studio v4 and v5, where the prop is ignored.

- chore: add sanity.cli.ts required by the v6 CLI

### Features

- upgrade @sanity/ui to v3, require Sanity Studio v4 or later ([#485](https://github.com/sanity-io/sanity-plugin-mux-input/issues/485)) ([6c148b0](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6c148b07418688bb8462b24ba35d1b2f57c601f6))

## [2.19.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.19.0...v2.19.1) (2026-06-09)

### Bug Fixes

- add support for sanity v6 and adjust peer dependencies ([#484](https://github.com/sanity-io/sanity-plugin-mux-input/issues/484)) ([c4dc9bf](https://github.com/sanity-io/sanity-plugin-mux-input/commit/c4dc9bf142a99539c117638fa17908109ffad14f))

## [2.19.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.18.0...v2.19.0) (2026-05-11)

### Features

- Send plugin version to Mux proxy via `sanityVersion` query param ([#482](https://github.com/sanity-io/sanity-plugin-mux-input/issues/482)) ([bf3de21](https://github.com/sanity-io/sanity-plugin-mux-input/commit/bf3de21ea0d02acbe338b679d78402a91dcfb56c))

## [2.18.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.17.0...v2.18.0) (2026-04-29)

### Features

- Add support for Google Drive share links ([#464](https://github.com/sanity-io/sanity-plugin-mux-input/issues/464)) ([f41961f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/f41961f793069542620c55db2df65c27394f33f2))
- Add support for SRT captions ([#481](https://github.com/sanity-io/sanity-plugin-mux-input/issues/481)) ([cd7aa33](https://github.com/sanity-io/sanity-plugin-mux-input/commit/cd7aa339f34d245ffb130fac3656dd291060cef3))

## [2.17.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.16.0...v2.17.0) (2026-03-11)

### Features

- watermark support ([#472](https://github.com/sanity-io/sanity-plugin-mux-input/issues/472)) ([b9af81f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/b9af81fd4b47dc5738ad6efcda1622a17f014439))

## [2.16.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.15.0...v2.16.0) (2026-03-05)

### Features

- Resync asset ([#469](https://github.com/sanity-io/sanity-plugin-mux-input/issues/469)) ([7076433](https://github.com/sanity-io/sanity-plugin-mux-input/commit/707643353c75984406ce141a4a6b62069f4bf7d8))

## [2.15.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.14.0...v2.15.0) (2026-02-18)

### Features

- Add DRM support ([#458](https://github.com/sanity-io/sanity-plugin-mux-input/issues/458)) ([363bf60](https://github.com/sanity-io/sanity-plugin-mux-input/commit/363bf600fc15d6ddadf59466a6401dde083515e7)), closes [#2](https://github.com/sanity-io/sanity-plugin-mux-input/issues/2) [#1](https://github.com/sanity-io/sanity-plugin-mux-input/issues/1)

## [2.14.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.13.0...v2.14.0) (2026-02-03)

### Features

- Add pagination in asset library ([#460](https://github.com/sanity-io/sanity-plugin-mux-input/issues/460)) ([96dc509](https://github.com/sanity-io/sanity-plugin-mux-input/commit/96dc509a0b937967d9c65fdae82c76b5206578be))
- text tracks management ([#462](https://github.com/sanity-io/sanity-plugin-mux-input/issues/462)) ([e1ad280](https://github.com/sanity-io/sanity-plugin-mux-input/commit/e1ad280fc81359dc4eea3c63b68fbea5be4fd50b))

## [2.13.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.12.1...v2.13.0) (2026-01-15)

### Features

- add file size and duration validation ([#454](https://github.com/sanity-io/sanity-plugin-mux-input/issues/454)) ([0a0b353](https://github.com/sanity-io/sanity-plugin-mux-input/commit/0a0b353efb25a16a9a3c156157e4126a6afc6bac))
- Add support for configuring HLS.js options ([#463](https://github.com/sanity-io/sanity-plugin-mux-input/issues/463)) ([7327643](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7327643063c54a1cbc716e124d5f22250b969db3))
- configure mime/type option ([#453](https://github.com/sanity-io/sanity-plugin-mux-input/issues/453)) ([7804a9b](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7804a9b5f34fa17df888f2b4f7a27e611453d2ce))

## [2.12.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.12.0...v2.12.1) (2025-12-18)

### Bug Fixes

- add sanity v5 in allowed peer dependency range ([#457](https://github.com/sanity-io/sanity-plugin-mux-input/issues/457)) ([33676e7](https://github.com/sanity-io/sanity-plugin-mux-input/commit/33676e7723dbd423bab9e5bbf2d9b906bda9b853))

## [2.12.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.11.2...v2.12.0) (2025-11-19)

### Features

- add static renditions and remove deprecated mp4_support ([#446](https://github.com/sanity-io/sanity-plugin-mux-input/issues/446)) ([d577543](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d577543916779eb65e0b31bbd8b3a100d1682653))

## [2.11.2](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.11.1...v2.11.2) (2025-11-13)

### Bug Fixes

- **deps:** upgrade tooling ([08eafbd](https://github.com/sanity-io/sanity-plugin-mux-input/commit/08eafbdddaacb0786857b241fffa106b11944df6))
- preview state missing on "Used by" list ([#448](https://github.com/sanity-io/sanity-plugin-mux-input/issues/448)) ([8af65f3](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8af65f363449a67b9289a9002b284eb66d2a21f8))
- trim whitespace from video URL before sending to Mux ([#451](https://github.com/sanity-io/sanity-plugin-mux-input/issues/451)) ([59f8407](https://github.com/sanity-io/sanity-plugin-mux-input/commit/59f8407426a6a4008d99b19d0031fa5d310eeb05))

## [2.11.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.11.0...v2.11.1) (2025-11-06)

### Bug Fixes

- import lazy MuxPlayer to avoid schema extraction errors ([#447](https://github.com/sanity-io/sanity-plugin-mux-input/issues/447)) ([ab6ffa6](https://github.com/sanity-io/sanity-plugin-mux-input/commit/ab6ffa69e3bb7a0d767509ee633dbe91182e33e5))

## [2.11.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.10.1...v2.11.0) (2025-11-03)

### Features

- Added `defaultPublic` configuration ([#438](https://github.com/sanity-io/sanity-plugin-mux-input/issues/438)) ([1a61f16](https://github.com/sanity-io/sanity-plugin-mux-input/commit/1a61f162df571ec6535a98e0c3c24e53231a4eb5))
- Added clear mechanism to remove corrupted uploads ([#439](https://github.com/sanity-io/sanity-plugin-mux-input/issues/439)) ([8d9c7f9](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8d9c7f926fdb1393598666c4e6113202aa41b5e5))

### Bug Fixes

- Upgraded Mux Player to 3.8.0 to fix issues with native chrome ([#441](https://github.com/sanity-io/sanity-plugin-mux-input/issues/441)) ([6ddc7b4](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6ddc7b48588424451ad032e23fcdf7a367caf234))

## [2.10.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.10.0...v2.10.1) (2025-11-03)

### Bug Fixes

- Renamed `Encoding Tiers` to Video `Quality Levels` ([#437](https://github.com/sanity-io/sanity-plugin-mux-input/issues/437)) ([57d6c79](https://github.com/sanity-io/sanity-plugin-mux-input/commit/57d6c799fb5cb0be8e4516b3ef2d146ec817de8b))

## [2.10.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.9.1...v2.10.0) (2025-10-24)

### Features

- Resync video metadata + fix CORS ([#436](https://github.com/sanity-io/sanity-plugin-mux-input/issues/436)) ([5f17fdf](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5f17fdfeb054d76c11c8f781b007feada513560e))

## [2.9.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.9.0...v2.9.1) (2025-10-16)

### Bug Fixes

- allow 0 as a valid time value for poster thumbnails ([#432](https://github.com/sanity-io/sanity-plugin-mux-input/issues/432)) ([9090fd5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9090fd527bf956b76341f96f9d3320d41171996c))

## [2.9.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.8.1...v2.9.0) (2025-08-07)

### Features

- Add asset title when importing videos from Mux ([#425](https://github.com/sanity-io/sanity-plugin-mux-input/issues/425)) ([73a523f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/73a523f9715e229f88c6397c1f948663b871b12a))

### Bug Fixes

- Show configuration when allowedRolesForConfiguration is not set ([#424](https://github.com/sanity-io/sanity-plugin-mux-input/issues/424)) ([32e4538](https://github.com/sanity-io/sanity-plugin-mux-input/commit/32e45389d5fb10e7bbee609187490b0c591637fa))

## [2.8.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.8.0...v2.8.1) (2025-07-10)

### Bug Fixes

- add sanity v4 in allowed peer dependency range ([08f2d5f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/08f2d5fbe5df585805032e1bf51091749101530e))
- broken sanity schema extract ([#416](https://github.com/sanity-io/sanity-plugin-mux-input/issues/416)) ([4d350c5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/4d350c5f570dd0b52c53669d6e916e0cbe62ddba))

## [2.8.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.7.0...v2.8.0) (2025-03-17)

### Features

- mark mux.videoAsset as document type ([#414](https://github.com/sanity-io/sanity-plugin-mux-input/issues/414)) ([40dac4d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/40dac4df7a0bbf7cf2d6e792944d7166eaee7fe9))

## [2.7.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.6.0...v2.7.0) (2025-03-07)

### Features

- add react 19 to peer deps ([6d83fcc](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6d83fcc5a5ecb8449f555923dc51c8b5f4f8d759))

## [2.6.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.5.0...v2.6.0) (2025-02-28)

### Features

- Improve Error Messaging for Signed URLs Configuration ([#402](https://github.com/sanity-io/sanity-plugin-mux-input/issues/402)) ([221e0c0](https://github.com/sanity-io/sanity-plugin-mux-input/commit/221e0c0a1ebb3a2fa6600bd302e6d537dbceee5e))
- Select Playback Policy ([#410](https://github.com/sanity-io/sanity-plugin-mux-input/issues/410)) ([75bfad6](https://github.com/sanity-io/sanity-plugin-mux-input/commit/75bfad6ecd14bb8559d4b1d7ee4494faebed4e30))
- Update MUX logo to the new one ([#411](https://github.com/sanity-io/sanity-plugin-mux-input/issues/411)) ([20917f1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/20917f1e0a1fa67df7efa6250ffbb9f140721395))

### Bug Fixes

- infinite loading issue in used by section of video details ([#409](https://github.com/sanity-io/sanity-plugin-mux-input/issues/409)) ([06aaba2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/06aaba20808de26a4149f6519cbaa6527a150eb7))

## [2.5.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.4.1...v2.5.0) (2025-02-06)

### Features

- Edit thumbnail ([#400](https://github.com/sanity-io/sanity-plugin-mux-input/issues/400)) ([ad45d32](https://github.com/sanity-io/sanity-plugin-mux-input/commit/ad45d32f2c496b9c36fa157d799b9d2807e325e8))

## [2.4.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.4.0...v2.4.1) (2025-02-05)

### Bug Fixes

- prevent infinite loading issue on video browser ([#399](https://github.com/sanity-io/sanity-plugin-mux-input/issues/399)) ([75ed1f5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/75ed1f53646eeb50cc1209d77748721feb0918e1))

## [2.4.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.6...v2.4.0) (2024-11-14)

### Features

- Add playback ID to details ([#352](https://github.com/sanity-io/sanity-plugin-mux-input/issues/352)) ([7e8b31e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7e8b31ec68309420d56a39372a7066580d4fdd2a))

### Bug Fixes

- getplaybackpolicy to support multiple policies ([#383](https://github.com/sanity-io/sanity-plugin-mux-input/issues/383)) ([5264aa5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5264aa5e27ecc6159a2edb6f1f10563b71fd0a01))

## [2.3.6](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.5...v2.3.6) (2024-06-12)

### Bug Fixes

- inline `use-error-boundary` for strict ESM compat ([#369](https://github.com/sanity-io/sanity-plugin-mux-input/issues/369)) ([036354f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/036354fddd1f9d0b0d2600015f9813b703e90cc4)), closes [#368](https://github.com/sanity-io/sanity-plugin-mux-input/issues/368)

## [2.3.5](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.4...v2.3.5) (2024-06-06)

### Bug Fixes

- single autogenerated subtitle, better GraphQL support, proper audio file previews, improved documentation ([#366](https://github.com/sanity-io/sanity-plugin-mux-input/issues/366)) ([594e999](https://github.com/sanity-io/sanity-plugin-mux-input/commit/594e999d0ae4031c12e2052add9d280f236bd339))

## [2.3.4](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.3...v2.3.4) (2024-04-08)

### Bug Fixes

- bundle `use-error-boundary` for strict ESM compat ([672b7ed](https://github.com/sanity-io/sanity-plugin-mux-input/commit/672b7ed533fc08330da947214cd26c90538e7ee3))

## [2.3.3](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.2...v2.3.3) (2024-04-08)

### Bug Fixes

- use `PKG_VERSION` env var instead of importing `package.json` ([3807429](https://github.com/sanity-io/sanity-plugin-mux-input/commit/380742918a6afebab3ded682b426a75fc276dbcc))

## [2.3.2](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.1...v2.3.2) (2024-04-08)

### Bug Fixes

- improve strict ESM compat, and use animated `@sanity/ui` components ([04de2cc](https://github.com/sanity-io/sanity-plugin-mux-input/commit/04de2cc5c2be5c039fc30830f0d977740e0dd1e2))

## [2.3.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.3.0...v2.3.1) (2024-04-08)

### Bug Fixes

- **deps:** bump `@sanity/pkg-utils` to optimize lodash ([887760e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/887760e8c113500049af41b8c762317a4d570999))

## [2.3.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.2.4...v2.3.0) (2024-04-08)

### Features

- configurable uploads and import from Mux ([#350](https://github.com/sanity-io/sanity-plugin-mux-input/issues/350)) ([0492fab](https://github.com/sanity-io/sanity-plugin-mux-input/commit/0492fab132bc717ab06c9ce3203b999af9c7f827))

## [2.2.4](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.2.3...v2.2.4) (2024-01-15)

### Bug Fixes

- **deps:** update example dependencies ([#313](https://github.com/sanity-io/sanity-plugin-mux-input/issues/313)) ([887d37e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/887d37e3151e043b13954a02f3d6805588877eb4))
- **deps:** Update example dependencies ([#319](https://github.com/sanity-io/sanity-plugin-mux-input/issues/319)) ([9940b26](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9940b263f7b2b752d545860fec50977b3d916e1b))
- **deps:** Update example dependencies ([#320](https://github.com/sanity-io/sanity-plugin-mux-input/issues/320)) ([d1cf2a2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d1cf2a23d1e74deea79bdc6422518032758d0664))
- **deps:** Update example dependencies ([#333](https://github.com/sanity-io/sanity-plugin-mux-input/issues/333)) ([244028a](https://github.com/sanity-io/sanity-plugin-mux-input/commit/244028a07da361fe43a78ee574126d6e490df01e))

## [2.2.3](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.2.2...v2.2.3) (2023-08-21)

### Bug Fixes

- add `node.module` condition ([7c622d6](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7c622d61f51233f4b03a6be5c297d76d69484ded))
- **deps:** Update example dependencies ([#311](https://github.com/sanity-io/sanity-plugin-mux-input/issues/311)) ([c622d9f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/c622d9f147e15df89c567f965050c3788d9dbecf))
- remove `node.require` condition ([65e1f4f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/65e1f4fb31515504d9225a949d3ea02e7180d206))

## [2.2.2](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.2.1...v2.2.2) (2023-08-10)

### Bug Fixes

- improve UI/UX in recent navigation improvements ([#308](https://github.com/sanity-io/sanity-plugin-mux-input/issues/308)) ([17d6dc9](https://github.com/sanity-io/sanity-plugin-mux-input/commit/17d6dc97643d656f2466e561d1ce2d811725d885))

## [2.2.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.2.0...v2.2.1) (2023-08-04)

### Bug Fixes

- **deps:** update dependency type-fest to v4 ([#301](https://github.com/sanity-io/sanity-plugin-mux-input/issues/301)) ([d0041ab](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d0041ab6ac6c6078dd89f1ce6d153cb4e1a972e0))

## [2.2.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.1.1...v2.2.0) (2023-08-03)

### Features

- better navigation; search by filename ([#299](https://github.com/sanity-io/sanity-plugin-mux-input/issues/299)) ([86936f4](https://github.com/sanity-io/sanity-plugin-mux-input/commit/86936f4a6815c75dd70d14f1ad59c64f5f028284))

## [2.1.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.1.0...v2.1.1) (2023-06-30)

### Bug Fixes

- Fix nextjs production build ([#292](https://github.com/sanity-io/sanity-plugin-mux-input/issues/292)) ([03307b3](https://github.com/sanity-io/sanity-plugin-mux-input/commit/03307b3d3783a2ec9ba0f9ac372a554b7ac1e886))

## [2.1.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.17...v2.1.0) (2023-06-27)

### Features

- **34584:** use studio v3 plugin API ([7bf2dbe](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7bf2dbe9867f15a54a43bff2946bd734c2ea48ef))

### Bug Fixes

- **deps:** update dependencies (non-major) ([#260](https://github.com/sanity-io/sanity-plugin-mux-input/issues/260)) ([5ea7949](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5ea794991ff62106b439d8a7931bf9afb81b74ec))
- **deps:** update dependencies (non-major) ([#272](https://github.com/sanity-io/sanity-plugin-mux-input/issues/272)) ([30595bb](https://github.com/sanity-io/sanity-plugin-mux-input/commit/30595bb1ab484779a01ab12e720eb672295e5875))
- **deps:** update dependencies (non-major) ([#276](https://github.com/sanity-io/sanity-plugin-mux-input/issues/276)) ([c5582c5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/c5582c54a1c985c4e7c5d62e31b7b4f8cad1ac1d))
- **deps:** update dependency scroll-into-view-if-needed to v3.0.10 ([#259](https://github.com/sanity-io/sanity-plugin-mux-input/issues/259)) ([f82b6e7](https://github.com/sanity-io/sanity-plugin-mux-input/commit/f82b6e7d385d44a073ec895f891789ca98dfe0c7))

## [2.0.17](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.16...v2.0.17) (2023-04-08)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#240](https://github.com/sanity-io/sanity-plugin-mux-input/issues/240)) ([08cb480](https://github.com/sanity-io/sanity-plugin-mux-input/commit/08cb480594093eb4d749f6da6073432d8a42d981))
- **deps:** update dependency media-chrome to ^0.18.8 ([#228](https://github.com/sanity-io/sanity-plugin-mux-input/issues/228)) ([0756cbc](https://github.com/sanity-io/sanity-plugin-mux-input/commit/0756cbce81f4f8121592bc64388f0a8a7166a1ee))
- **deps:** update dependency scroll-into-view-if-needed to v3.0.8 ([#254](https://github.com/sanity-io/sanity-plugin-mux-input/issues/254)) ([281f5c0](https://github.com/sanity-io/sanity-plugin-mux-input/commit/281f5c06e15029d99581de1b7670a5bc65e1976a))
- pin jsonwebtoken version to ^1.0.5 ([#253](https://github.com/sanity-io/sanity-plugin-mux-input/issues/253)) ([9b7fb30](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9b7fb30d1513fb68db3da3c85186b8c9953cd2ca))

## [2.0.16](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.15...v2.0.16) (2023-03-08)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#227](https://github.com/sanity-io/sanity-plugin-mux-input/issues/227)) ([309df5d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/309df5d8b138c127aa26687afa2e4db15c9b103c))

## [2.0.15](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.14...v2.0.15) (2023-02-27)

### Bug Fixes

- **deps:** update dependency media-chrome to ^0.18.5 ([#220](https://github.com/sanity-io/sanity-plugin-mux-input/issues/220)) ([ce5183c](https://github.com/sanity-io/sanity-plugin-mux-input/commit/ce5183ce11d4d8970b058e0f4c5dc2f5736e7c1d))

## [2.0.14](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.13...v2.0.14) (2023-02-27)

### Bug Fixes

- **hls.js:** remove vite workaround ([#219](https://github.com/sanity-io/sanity-plugin-mux-input/issues/219)) ([0d2b8e4](https://github.com/sanity-io/sanity-plugin-mux-input/commit/0d2b8e427a1e6e97d131aa8e6ce83384f856a516))

## [2.0.13](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.12...v2.0.13) (2023-02-27)

### Bug Fixes

- **deps:** update devdependencies (non-major) ([#217](https://github.com/sanity-io/sanity-plugin-mux-input/issues/217)) ([b0435a2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/b0435a26faaa82a91257fa84170e7d36edb11a07))

## [2.0.12](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.11...v2.0.12) (2023-02-27)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#211](https://github.com/sanity-io/sanity-plugin-mux-input/issues/211)) ([fa55b01](https://github.com/sanity-io/sanity-plugin-mux-input/commit/fa55b01061512f5297904a2f029be5e2d7d3fd62))
- refactor clientConfig to config() ([#214](https://github.com/sanity-io/sanity-plugin-mux-input/issues/214)) ([8188be2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8188be2e6771503d0a34dbcc3fdb2f7eb075731b))

## [2.0.11](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.10...v2.0.11) (2023-02-14)

### Bug Fixes

- add CMS tracking for Mux Data ([#205](https://github.com/sanity-io/sanity-plugin-mux-input/issues/205)) ([55d0587](https://github.com/sanity-io/sanity-plugin-mux-input/commit/55d0587c65a19db4cc1603a1b595ff6ff8be642c))
- **deps:** update dependency media-chrome to ^0.18.2 ([#204](https://github.com/sanity-io/sanity-plugin-mux-input/issues/204)) ([8a9e2d8](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8a9e2d80c0eca9b36e941d75e590abf0e479a90b))

## [2.0.10](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.9...v2.0.10) (2023-02-04)

### Bug Fixes

- **deps:** update dependency jsonwebtoken-esm to v2 ([#195](https://github.com/sanity-io/sanity-plugin-mux-input/issues/195)) ([d13760f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d13760fa540bb3c5e9a68283f7b5f00e9e40f4fb))

## [2.0.9](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.8...v2.0.9) (2023-02-02)

### Bug Fixes

- **deps:** update dependencies (non-major) ([#194](https://github.com/sanity-io/sanity-plugin-mux-input/issues/194)) ([6b79ed6](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6b79ed6b6bcebbad7ac51f76d6d63a1060fc7b5d))
- **deps:** update dependency @mux/mux-player-react to ^1.6.0 ([#190](https://github.com/sanity-io/sanity-plugin-mux-input/issues/190)) ([34d52d9](https://github.com/sanity-io/sanity-plugin-mux-input/commit/34d52d9f2ae33e8858543574c2172a352d862d97))
- **deps:** update dependency @mux/mux-player-react to ^1.7.0 ([#200](https://github.com/sanity-io/sanity-plugin-mux-input/issues/200)) ([59a22a7](https://github.com/sanity-io/sanity-plugin-mux-input/commit/59a22a708d795d6a74d2bad2cb82ed0c1380a239))

## [2.0.8](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.7...v2.0.8) (2023-01-19)

### Bug Fixes

- **deps:** update dependency media-chrome to ^0.17.1 ([7f64948](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7f649480fd1ac10bfe6552953326df064e8ad99d))
- typo in `crossOrigin`, should be 'anonymous' ([f51be9e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/f51be9e95e48be83281c5f962ca64c6f94930777))

## [2.0.7](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.6...v2.0.7) (2023-01-18)

### Bug Fixes

- **deps:** update dependency swr to ^2.0.1 ([b3a249e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/b3a249e1d26b7ec09daa199908d4ef60721501d8))

## [2.0.6](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.5...v2.0.6) (2023-01-14)

### Bug Fixes

- workaround `hls.js` bug affecting `vite` ([f4e3ab2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/f4e3ab230400dc17da4483a473be68061e798ca7))

## [2.0.5](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.4...v2.0.5) (2023-01-14)

### Bug Fixes

- **deps:** update dependency swr to v2 ([d60f0a6](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d60f0a65c04280235ce42668787a56664fcede5c))
- use `@mux/mux-video-react` ([f289350](https://github.com/sanity-io/sanity-plugin-mux-input/commit/f2893507bd99b1ba8fb4f0d355189f70f69caa26))

## [2.0.4](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.3...v2.0.4) (2023-01-12)

### Bug Fixes

- better shared dependencies deduping ([09619e2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/09619e2aa65aab919f8354dba0f4d480d3761587))
- **deps:** regenerate package-lock.json ([6ff5560](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6ff55607f1907d04d4acad9603d8fb94cb6909e4))
- **deps:** upgrade rxjs to v7 ([01175e1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/01175e1b42ec43947f064f366c2b7d4bf031a26a))
- properly type secrets document ([5de146e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5de146e3b2b608c6877baf51c7fa360c48b16f44))

## [2.0.3](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.2...v2.0.3) (2023-01-04)

### Bug Fixes

- **deps:** npx @sanity/plugin-kit inject ([be332e0](https://github.com/sanity-io/sanity-plugin-mux-input/commit/be332e097cddcf1e25ebd3151ac4c418aae3bef1))

## [2.0.2](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.1...v2.0.2) (2022-12-01)

### Bug Fixes

- bump deps ([e894375](https://github.com/sanity-io/sanity-plugin-mux-input/commit/e894375943aab8d369502f66b434b5a6b92a4fe5))
- **deps:** update dependency @mux/upchunk to v3 (main) ([#164](https://github.com/sanity-io/sanity-plugin-mux-input/issues/164)) ([2b7f2ea](https://github.com/sanity-io/sanity-plugin-mux-input/commit/2b7f2ea1c1b465b2e2c68478620bdb3c5ee2843b))

## [2.0.1](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0...v2.0.1) (2022-11-25)

### Bug Fixes

- **deps:** sanity ^3.0.0 (works with rc.3) ([d12a3ab](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d12a3ab6aa38be3dc8530e851aeb7f0f262d2152))

## [2.0.0](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v1.1.7...v2.0.0) (2022-11-17)

### ⚠ BREAKING CHANGES

- this version does not work in Sanity Studio v2
- The Studio v3 version of this plugin requires a migration away from sanity.json to sanity.config.js.

### Features

- bump major ([5893c0d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5893c0d37efc1adf91bf3cd621ca40c6e502b9b6))
- cut new v3 release ([7f63c86](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7f63c86d2e3f2a6502ef049987e42303a7a15a0f))
- initial Sanity Studio v3 release ([c872cd7](https://github.com/sanity-io/sanity-plugin-mux-input/commit/c872cd7eb70a2d22f4d471fe57f127355395400e))

### Bug Fixes

- all-in on ESM for now ([1dfa2aa](https://github.com/sanity-io/sanity-plugin-mux-input/commit/1dfa2aaa9bad004bf8d4843647ecd88024e868d0))
- bump last v2 version ([#87](https://github.com/sanity-io/sanity-plugin-mux-input/issues/87)) ([d72b490](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d72b490ba24b2d36b1a52a850be831b20f8e40ef))
- code split around issues in CJS ([e113b1d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/e113b1d4d44b94e98d3fe81d0a8e09bf65b6e194))
- **deps:** `@sanity/ui` is a normal dependency, not a peer dependency ([7cf3c8e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7cf3c8e6cde2b229c6f96521be620338aac5aeb9))
- **deps:** update `@sanity/ui` ([76f59f1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/76f59f14d603846cd429a989f2173369db568349))
- **deps:** update dependencies (non-major) (main) ([#76](https://github.com/sanity-io/sanity-plugin-mux-input/issues/76)) ([6a5456d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6a5456dc8e1a1c6746ea9800c89872138a19919b))
- **deps:** update dependency @sanity/icons to v1.3.9-beta.3 (main) ([#117](https://github.com/sanity-io/sanity-plugin-mux-input/issues/117)) ([6cad5de](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6cad5de03ac02f28ca63b27e224c6aac0c24e2db))
- **deps:** update dependency @sanity/semantic-release-preset to ^1.1.3 ([#69](https://github.com/sanity-io/sanity-plugin-mux-input/issues/69)) ([6ca170f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6ca170fdfa87c39179da29b73da6d7c99ec4f278))
- **deps:** update dependency @sanity/ui to v1 (main) ([#136](https://github.com/sanity-io/sanity-plugin-mux-input/issues/136)) ([61ee885](https://github.com/sanity-io/sanity-plugin-mux-input/commit/61ee8854e4d87daa402597bb6f41dd35235df83a))
- **deps:** update dependency motion to ^10.13.2 ([#62](https://github.com/sanity-io/sanity-plugin-mux-input/issues/62)) ([594d5df](https://github.com/sanity-io/sanity-plugin-mux-input/commit/594d5df91d3f8b9c92c7778b8449834403a09849))
- **deps:** update dependency motion to ^10.13.3 ([#66](https://github.com/sanity-io/sanity-plugin-mux-input/issues/66)) ([d741b8f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d741b8f581a2e4fb12c9295b0f9f194016afca49))
- **deps:** update devdependencies (non-major) ([#67](https://github.com/sanity-io/sanity-plugin-mux-input/issues/67)) ([31711b5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/31711b58aa71feaf78942866980e4f07c927d9be))
- **deps:** update sanity packages to v1 (main) (major) ([#70](https://github.com/sanity-io/sanity-plugin-mux-input/issues/70)) ([49decd4](https://github.com/sanity-io/sanity-plugin-mux-input/commit/49decd4eb649dc49c2121ca07a2a8c99172f07d6))
- **docs:** add changelog generation ([45d9208](https://github.com/sanity-io/sanity-plugin-mux-input/commit/45d9208666ec8d1dbd8888679361ca7262f5cbe1))
- **docs:** refer to mux player ([30cf63e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/30cf63e550da5ff9c46a76c7814a7d728efdad63))
- dynamic import in vite dev mode ([9b322ef](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9b322ef9b8969b71b8f63df3a7609269df634f7a)), closes [#65](https://github.com/sanity-io/sanity-plugin-mux-input/issues/65)
- dynamic imports ([0a544bf](https://github.com/sanity-io/sanity-plugin-mux-input/commit/0a544bf7d351c20dc86ff3a8fd26531a86a45a2f))
- enable dynamic chunk size in upChunk ([#88](https://github.com/sanity-io/sanity-plugin-mux-input/issues/88)) ([8e85465](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8e8546575da980f9584c5e8687f965a22194e6d0))
- import statements ([3624726](https://github.com/sanity-io/sanity-plugin-mux-input/commit/36247262a95e81c2cb6c94ee1917f0b00491a312))
- it never ends ([8dd6a5d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8dd6a5d748a812d299f21d2bc2e5f2b4b1907da4))
- make it stoooooop ([5431b51](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5431b5171f989d36bd4c38e06315bf096b742b51))
- migrate to @mux/playback-core ([ee36951](https://github.com/sanity-io/sanity-plugin-mux-input/commit/ee369510570127f6433c01db2af6f3d96485b79c))
- parcel bundling error ([#107](https://github.com/sanity-io/sanity-plugin-mux-input/issues/107)) ([3d647d2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/3d647d23411835cbbacaade285e04d18e8869f74))
- publish src folder ([5c2773e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5c2773eec2fd5433318ae56faf9d1189afb61fee))
- remove `cdn.skypack.dev` workaround ([1d5f2c2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/1d5f2c29da9e77b60203c7fadc6463727f66d184))
- retry parcel and next ([41860ca](https://github.com/sanity-io/sanity-plugin-mux-input/commit/41860ca89a92bf4e3822546605f4fe1c1fea88c8))
- set pagination per page back to 200 ([e6f3a16](https://github.com/sanity-io/sanity-plugin-mux-input/commit/e6f3a16feefe79f4af05ae91c32c9938ec7764d9))
- support `dev-preview.21` and later ([387e2f1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/387e2f16f6804c5c4287509dae0bd3d6770c7ce7))
- trying a last resort ([1cfc8ff](https://github.com/sanity-io/sanity-plugin-mux-input/commit/1cfc8ff5b3cad6ab1862e327bc2793a4a49268f3))
- turn off code splitting to see if it helps ([82e3f6b](https://github.com/sanity-io/sanity-plugin-mux-input/commit/82e3f6b300593d36eb5cc8dd667dc2d808ca36e7))
- typo ([00e32d5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/00e32d5a2f4c60162b4544a80583b7bc79c813c5))
- ugh save me from this yak shaving ([87cc142](https://github.com/sanity-io/sanity-plugin-mux-input/commit/87cc142ef17f5a0229b037ca1512a59ef50874b2))
- update channel to v3-studio to avoid "main" ([e41e25f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/e41e25fb1bcea903dce9f530ffa72089b7064d5d))
- update deps ([4f722e9](https://github.com/sanity-io/sanity-plugin-mux-input/commit/4f722e9284fc648c4b4163bd281b16c7d57d6980))
- update media-chrome to v0.9.0 ([17bf849](https://github.com/sanity-io/sanity-plugin-mux-input/commit/17bf8497bf346f4b0eb70f1dac5c40ecf4dcd392))
- update publish token ([cca809f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/cca809fea731934e9a70b1275c3d9030b9d80c5f))
- update to latest RC ([83745d8](https://github.com/sanity-io/sanity-plugin-mux-input/commit/83745d82b8dd6363cb95aefa29148da53b26bf66))
- url.startsWith error in vite dev mode ([9f1102d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9f1102d39fcb0f76dd35bc853e1e8f77c193c212))
- use default chunkSize ([2e4b964](https://github.com/sanity-io/sanity-plugin-mux-input/commit/2e4b9645123de3c6c4fd86fd217ba9c4a2b1e093)), closes [#86](https://github.com/sanity-io/sanity-plugin-mux-input/issues/86)
- use jsx preserve ([2c0d51d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/2c0d51d789f2ebcc11a8d4149761f079e036680f))

## [2.0.0-v3-studio.22](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.21...v2.0.0-v3-studio.22) (2022-11-08)

### Bug Fixes

- remove `cdn.skypack.dev` workaround ([1d5f2c2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/1d5f2c29da9e77b60203c7fadc6463727f66d184))

## [2.0.0-v3-studio.21](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.20...v2.0.0-v3-studio.21) (2022-11-08)

### Bug Fixes

- **deps:** update dependency @sanity/icons to v1.3.9-beta.3 (main) ([#117](https://github.com/sanity-io/sanity-plugin-mux-input/issues/117)) ([6cad5de](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6cad5de03ac02f28ca63b27e224c6aac0c24e2db))
- **deps:** update dependency @sanity/ui to v1 (main) ([#136](https://github.com/sanity-io/sanity-plugin-mux-input/issues/136)) ([61ee885](https://github.com/sanity-io/sanity-plugin-mux-input/commit/61ee8854e4d87daa402597bb6f41dd35235df83a))
- update to latest RC ([83745d8](https://github.com/sanity-io/sanity-plugin-mux-input/commit/83745d82b8dd6363cb95aefa29148da53b26bf66))

## [2.0.0-v3-studio.20](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.19...v2.0.0-v3-studio.20) (2022-10-12)

### Bug Fixes

- publish src folder ([5c2773e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/5c2773eec2fd5433318ae56faf9d1189afb61fee))

## [2.0.0-v3-studio.19](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.18...v2.0.0-v3-studio.19) (2022-10-10)

### Bug Fixes

- support `dev-preview.21` and later ([387e2f1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/387e2f16f6804c5c4287509dae0bd3d6770c7ce7))

## [2.0.0-v3-studio.18](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.17...v2.0.0-v3-studio.18) (2022-10-10)

### Bug Fixes

- update deps ([4f722e9](https://github.com/sanity-io/sanity-plugin-mux-input/commit/4f722e9284fc648c4b4163bd281b16c7d57d6980))

## [2.0.0-v3-studio.17](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.16...v2.0.0-v3-studio.17) (2022-10-10)

### Bug Fixes

- **deps:** update `@sanity/ui` ([76f59f1](https://github.com/sanity-io/sanity-plugin-mux-input/commit/76f59f14d603846cd429a989f2173369db568349))

## [2.0.0-v3-studio.16](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.15...v2.0.0-v3-studio.16) (2022-10-10)

### Bug Fixes

- **docs:** refer to mux player ([30cf63e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/30cf63e550da5ff9c46a76c7814a7d728efdad63))
- parcel bundling error ([#107](https://github.com/sanity-io/sanity-plugin-mux-input/issues/107)) ([3d647d2](https://github.com/sanity-io/sanity-plugin-mux-input/commit/3d647d23411835cbbacaade285e04d18e8869f74))

## [2.0.0-v3-studio.15](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.14...v2.0.0-v3-studio.15) (2022-09-29)

### Bug Fixes

- use default chunkSize ([2e4b964](https://github.com/sanity-io/sanity-plugin-mux-input/commit/2e4b9645123de3c6c4fd86fd217ba9c4a2b1e093)), closes [#86](https://github.com/sanity-io/sanity-plugin-mux-input/issues/86)

## [2.0.0-v3-studio.14](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.13...v2.0.0-v3-studio.14) (2022-09-29)

### Bug Fixes

- enable dynamic chunk size in upChunk ([#88](https://github.com/sanity-io/sanity-plugin-mux-input/issues/88)) ([8e85465](https://github.com/sanity-io/sanity-plugin-mux-input/commit/8e8546575da980f9584c5e8687f965a22194e6d0))

## [2.0.0-v3-studio.13](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.12...v2.0.0-v3-studio.13) (2022-09-29)

### Bug Fixes

- bump last v2 version ([#87](https://github.com/sanity-io/sanity-plugin-mux-input/issues/87)) ([d72b490](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d72b490ba24b2d36b1a52a850be831b20f8e40ef))
- **deps:** `@sanity/ui` is a normal dependency, not a peer dependency ([7cf3c8e](https://github.com/sanity-io/sanity-plugin-mux-input/commit/7cf3c8e6cde2b229c6f96521be620338aac5aeb9))
- **deps:** update dependencies (non-major) (main) ([#76](https://github.com/sanity-io/sanity-plugin-mux-input/issues/76)) ([6a5456d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6a5456dc8e1a1c6746ea9800c89872138a19919b))

# [2.0.0-v3-studio.12](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.11...v2.0.0-v3-studio.12) (2022-08-17)

### Bug Fixes

- url.startsWith error in vite dev mode ([9f1102d](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9f1102d39fcb0f76dd35bc853e1e8f77c193c212))

# [2.0.0-v3-studio.11](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.10...v2.0.0-v3-studio.11) (2022-08-17)

### Bug Fixes

- dynamic import in vite dev mode ([9b322ef](https://github.com/sanity-io/sanity-plugin-mux-input/commit/9b322ef9b8969b71b8f63df3a7609269df634f7a)), closes [#65](https://github.com/sanity-io/sanity-plugin-mux-input/issues/65)

# [2.0.0-v3-studio.10](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.9...v2.0.0-v3-studio.10) (2022-08-17)

### Bug Fixes

- **deps:** update sanity packages to v1 (main) (major) ([#70](https://github.com/sanity-io/sanity-plugin-mux-input/issues/70)) ([49decd4](https://github.com/sanity-io/sanity-plugin-mux-input/commit/49decd4eb649dc49c2121ca07a2a8c99172f07d6))

# [2.0.0-v3-studio.9](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.8...v2.0.0-v3-studio.9) (2022-08-17)

### Bug Fixes

- **deps:** update dependency @sanity/semantic-release-preset to ^1.1.3 ([#69](https://github.com/sanity-io/sanity-plugin-mux-input/issues/69)) ([6ca170f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/6ca170fdfa87c39179da29b73da6d7c99ec4f278))

# [2.0.0-v3-studio.8](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.7...v2.0.0-v3-studio.8) (2022-08-17)

### Bug Fixes

- **deps:** update devdependencies (non-major) ([#67](https://github.com/sanity-io/sanity-plugin-mux-input/issues/67)) ([31711b5](https://github.com/sanity-io/sanity-plugin-mux-input/commit/31711b58aa71feaf78942866980e4f07c927d9be))

# [2.0.0-v3-studio.7](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.6...v2.0.0-v3-studio.7) (2022-08-17)

### Bug Fixes

- **deps:** update dependency motion to ^10.13.3 ([#66](https://github.com/sanity-io/sanity-plugin-mux-input/issues/66)) ([d741b8f](https://github.com/sanity-io/sanity-plugin-mux-input/commit/d741b8f581a2e4fb12c9295b0f9f194016afca49))

# [2.0.0-v3-studio.6](https://github.com/sanity-io/sanity-plugin-mux-input/compare/v2.0.0-v3-studio.5...v2.0.0-v3-studio.6) (2022-08-17)

### Bug Fixes

- **docs:** add changelog generation ([45d9208](https://github.com/sanity-io/sanity-plugin-mux-input/commit/45d9208666ec8d1dbd8888679361ca7262f5cbe1))
