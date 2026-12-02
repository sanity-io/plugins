---
'sanity-plugin-bynder-input': patch
---

`BynderDiff` now loads its implementation on demand with its own loading state, so the Studio diff internals it uses are no longer loaded with the schema.
