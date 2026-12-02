---
'sanity-plugin-hotspot-array': patch
---

`ImageHotspotArray` now loads its implementation on demand with its own loading state, so the Studio internals it uses are no longer loaded with the plugin config.
