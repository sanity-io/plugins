---
'@sanity/google-maps-input': patch
---

`GeopointInput`, `GeopointRadiusInput` and `GeopointDiff` now load their implementation on demand with their own loading state, so the Studio form and diff internals they use are no longer loaded with the plugin config.
