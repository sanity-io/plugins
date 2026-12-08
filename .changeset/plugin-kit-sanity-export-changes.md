---
'@sanity/plugin-kit': minor
---

`plugin-kit/studio-v7-exports` reads the Studio v7 export changes from the `lib/export-changes.json` that the plugin's `sanity` ships, and never fetches anything. It only reports once the plugin has a `sanity` that ships the file (sanity 7.0.0 and later): with Studio v6 installed, it reports nothing. A moved export that no Studio v6 release exports at its new path is reported instead of rewritten while the plugin supports v6.
