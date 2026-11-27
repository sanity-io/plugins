---
'@sanity/google-maps-input': major
'sanity-plugin-bynder-input': major
---

The exported input and diff components that use the Studio's form internals are now `React.lazy` components, so they load those internals on demand. Inside the Studio form they work as before; when rendering them elsewhere, wrap them in a `Suspense` boundary.
