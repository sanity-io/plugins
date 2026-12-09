---
'@sanity/vite-plugin-temporary-studio-v7-compat-for-node-modules': major
---

Initial release: a temporary Vite plugin that lets a studio that works on Sanity Studio v6 upgrade to v7 while its plugins add support for v7. It fixes imports of exports v7 moved, and stands in for `useSource` and `useColorScheme`, in `node_modules` only, and fails the build with what to change on the same imports in the studio's own code
