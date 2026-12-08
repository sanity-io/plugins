---
'@sanity/scheduled-publishing': patch
---

Move styling from vanilla-extract to CSS Modules. The stylesheet still ships as the `./bundle.css` export and keeps the same rules, now with content-hashed class names.
