---
'sanity-plugin-documents-pane': patch
---

The documents list now loads on demand with its own loading state, so the Studio preview and document internals it uses are no longer loaded with the structure config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
