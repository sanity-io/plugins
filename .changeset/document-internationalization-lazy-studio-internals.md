---
'@sanity/document-internationalization': patch
---

The translations menu, the bulk publish checks, the delete-translation previews and the reference strengthening now load on demand, each behind its own loading state, so the Studio internals they use are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
