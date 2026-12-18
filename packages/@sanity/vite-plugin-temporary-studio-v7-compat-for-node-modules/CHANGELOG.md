# @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules

## 1.0.1

### Patch Changes

- [#2576](https://github.com/sanity-io/plugins/pull/2576) [`266daa0`](https://github.com/sanity-io/plugins/commit/266daa04b14eb796b48fd232e4ba1986d036297a) Thanks [@stipsan](https://github.com/stipsan)! - Add `sanity-studio-plugin` to the package.json `keywords`, so npm searches for `keywords:sanity-studio-plugin` find this package

- [#2565](https://github.com/sanity-io/plugins/pull/2565) [`1d9a7ea`](https://github.com/sanity-io/plugins/commit/1d9a7ea2edab0edac0db77d97b75b7ab521eedc3) Thanks [@stipsan](https://github.com/stipsan)! - Declare `sanity` `^7.0.0-0` as a peer dependency, since the plugin is only meant for Studio v7

## 1.0.0

### Major Changes

- [#2493](https://github.com/sanity-io/plugins/pull/2493) [`bde9dd0`](https://github.com/sanity-io/plugins/commit/bde9dd0a3f056940b5caf8c93158c921c4e1c6b1) Thanks [@stipsan](https://github.com/stipsan)! - Initial release: a temporary Vite plugin that lets a studio that works on Sanity Studio v6 upgrade to v7 while its plugins add support for v7. It fixes imports of exports v7 moved, and stands in for `useSource` and `useColorScheme`, in `node_modules` only, and fails the build with what to change on the same imports in the studio's own code
