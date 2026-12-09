# @sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules

## 1.0.0

### Major Changes

- [#2493](https://github.com/sanity-io/plugins/pull/2493) [`bde9dd0`](https://github.com/sanity-io/plugins/commit/bde9dd0a3f056940b5caf8c93158c921c4e1c6b1) Thanks [@stipsan](https://github.com/stipsan)! - Initial release: a temporary Vite plugin that lets a studio that works on Sanity Studio v6 upgrade to v7 while its plugins add support for v7. It fixes imports of exports v7 moved, and stands in for `useSource` and `useColorScheme`, in `node_modules` only, and fails the build with what to change on the same imports in the studio's own code
