---
'sanity-plugin-cloudinary': patch
---

The Cloudinary asset diff now loads on demand with its own loading state, so the Studio diff internals it uses are no longer loaded with the schema. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
