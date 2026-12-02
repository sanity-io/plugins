---
'@sanity/orderable-document-list': patch
---

The orderable list now loads on demand with its own loading state, so the Studio internals it uses are no longer loaded with the structure config. Document ID helpers now come from `@sanity/client/csm`.
