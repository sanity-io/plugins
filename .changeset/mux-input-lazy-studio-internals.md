---
'sanity-plugin-mux-input': patch
---

The Mux video input and the Videos tool now load on demand with their own loading states, so the Studio internals they use are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency instead of a dev dependency.
