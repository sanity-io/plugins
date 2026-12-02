---
'sanity-plugin-utils': patch
---

`useOpenInNewPane` reads `RouterContext` from `sanity/_singletons`, the entry that owns it, instead of `sanity/router`.
