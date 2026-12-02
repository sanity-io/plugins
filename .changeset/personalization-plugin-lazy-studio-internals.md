---
'@sanity/personalization-plugin': patch
---

The experiment selector input now loads on demand with its own loading state, so the Studio internals it uses are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
