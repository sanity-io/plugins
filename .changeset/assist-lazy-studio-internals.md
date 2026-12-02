---
'@sanity/assist': patch
---

The Assist inspector, the instruction forms, the Portable Text block wrapper and the user-input dialog now load on demand, so the Studio form internals they use are no longer loaded with the plugin config. Each has its own loading state; the block wrapper shows the default block while it loads and is preloaded when the studio opens, so blocks mount once. Document ID helpers now come from `@sanity/client/csm`, `isKeySegment` from `@sanity/types` and `PaneRouterContext` from `sanity/_singletons`; `@sanity/types` is now a dependency.
