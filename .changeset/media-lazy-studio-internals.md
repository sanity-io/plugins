---
'sanity-plugin-media': patch
---

The referring documents list in the asset dialog now loads on demand with its own loading state, so the Studio preview internals it uses are no longer loaded with the plugin. Document ID helpers now come from `@sanity/client/csm`.
