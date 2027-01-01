# @sanity/scheduled-publishing

## 2.0.6

### Patch Changes

- [#2656](https://github.com/sanity-io/plugins/pull/2656) [`4ee2274`](https://github.com/sanity-io/plugins/commit/4ee2274208c7539b6123a9fe36ac8e3bb7d2a72a) Thanks [@squiggler-app](https://github.com/apps/squiggler-app)! - Update dependencies.

- [#2641](https://github.com/sanity-io/plugins/pull/2641) [`f32e7f4`](https://github.com/sanity-io/plugins/commit/f32e7f48a25bbcb1a47d1e160491900150f5ab17) Thanks [@stipsan](https://github.com/stipsan)! - Update dependency `@tanstack/react-virtual` to `^3.15.5`

## 2.0.5

### Patch Changes

- [#2594](https://github.com/sanity-io/plugins/pull/2594) [`af8bd8f`](https://github.com/sanity-io/plugins/commit/af8bd8f074050f0c5e50b311211b291dad6cd739) Thanks [@stipsan](https://github.com/stipsan)! - Add README badges that show whether the package supports each Sanity Studio major its `sanity` peer range allows

## 2.0.4

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

## 2.0.3

### Patch Changes

- [#2553](https://github.com/sanity-io/plugins/pull/2553) [`35c3255`](https://github.com/sanity-io/plugins/commit/35c3255d41b7b1e030856964139ab4a56d7cdd00) Thanks [@stipsan](https://github.com/stipsan)! - Accept Studio v7's `@sanity/util` alongside v6 (`^6.28.0 || ^7.0.0`), so a v7 Studio no longer installs a v6 copy of it for the plugin

## 2.0.2

### Patch Changes

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sideEffects` in `package.json`. Only stylesheets and the files that import them are marked as having side effects, so bundlers can tree-shake everything else.

- [#2523](https://github.com/sanity-io/plugins/pull/2523) [`ab1ed97`](https://github.com/sanity-io/plugins/commit/ab1ed97338afa0f26221c37e46b6540118e6db8e) Thanks [@stipsan](https://github.com/stipsan)! - Move styling from vanilla-extract to CSS Modules. The stylesheet still ships as the `./bundle.css` export and keeps the same rules, now with content-hashed class names.

- [#2498](https://github.com/sanity-io/plugins/pull/2498) [`4fdf2af`](https://github.com/sanity-io/plugins/commit/4fdf2af46e0723ce492f1f40b09634ef08393ed5) Thanks [@stipsan](https://github.com/stipsan)! - Import `@sanity/ui/styles.css` at the plugin's entry, so it no longer relies on the studio loading the stylesheet of `@sanity/ui`

- [#2496](https://github.com/sanity-io/plugins/pull/2496) [`f67771a`](https://github.com/sanity-io/plugins/commit/f67771a6d09c6c4bd25fd1ec557a827718d373d6) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Log usage telemetry when a schedule is created, rescheduled, deleted or published now, and when the Schedules tool is opened. The events carry only where the action started (the document action or the tool) and, for deletes, how many schedules were deleted; no document or schedule IDs, content or user data.

## 2.0.1

### Patch Changes

- [#2461](https://github.com/sanity-io/plugins/pull/2461) [`d7ab22a`](https://github.com/sanity-io/plugins/commit/d7ab22a9838e3a28bb194f79b96fb93e7ef3b536) Thanks [@pedrobonamin](https://github.com/pedrobonamin)! - Only request the upsell content when it will be shown: on plans that have scheduled publishing, the plugin no longer calls `/journey/scheduled-publishing` when the studio loads

## 2.0.0

### Major Changes

- [#2401](https://github.com/sanity-io/plugins/pull/2401) [`7c90916`](https://github.com/sanity-io/plugins/commit/7c9091691d5dbfc88069b1709821e0257eaac0b1) Thanks [@robinpyon](https://github.com/robinpyon), [@snorrees](https://github.com/snorrees), [@hdoro](https://github.com/hdoro), [@stipsan](https://github.com/stipsan), [@geball](https://github.com/geball), [@pedrobonamin](https://github.com/pedrobonamin), [@rexxars](https://github.com/rexxars), [@mmgj](https://github.com/mmgj), [@nkgentile](https://github.com/nkgentile), [@thebiggianthead](https://github.com/thebiggianthead), [@evenwestvang](https://github.com/evenwestvang), [@jordanl17](https://github.com/jordanl17), [@laurenashpole](https://github.com/laurenashpole), [@juice49](https://github.com/juice49), [@bjoerge](https://github.com/bjoerge), [@RitaDias](https://github.com/RitaDias)! - Move scheduled publishing out of Sanity Studio core and into this plugin
  
  Studio core no longer includes legacy scheduled publishing in Studio v7, so it ships here again as an opt-in plugin, built from the code that was in core.
  
  - **Studio v6 (6.26+) or v7 required**: the plugin imports Studio internals from the paths Studio v7 uses, which Studio v6 also provides from that release on
  - **New configuration**: add `scheduledPublishing()` to `plugins`, and pass `inputDateTimeFormat` to it instead of setting the `scheduledPublishing` workspace option. Installing the plugin is the opt-in: the Schedules tool is listed whenever the plugin is installed, and shows the upsell on plans without scheduled publishing
  - **React 19.2+ required**
  - **ESM-only**, built with React Compiler
  - **No styled-components**: styles ship as `@sanity/scheduled-publishing/bundle.css`, imported automatically

- [#2424](https://github.com/sanity-io/plugins/pull/2424) [`750beb0`](https://github.com/sanity-io/plugins/commit/750beb0f51a19cb8d48d2e7a419aeade758232f6) Thanks [@stipsan](https://github.com/stipsan)! - Drops Studio v5, raises the Studio v6 requirement to `^6.27.0`, and adds Studio v7 support (`sanity` peer `^6.27.0 || ^7.0.0-0`).
