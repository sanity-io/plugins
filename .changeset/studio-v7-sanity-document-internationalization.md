---
'@sanity/document-internationalization': major
---

Support Sanity Studio v7 and drop support for Studio v5. Requires `sanity` `^6.27.0` or `^7`; studios on older versions should stay on the previous major. Its Sanity Studio package dependencies also accept v7, so they dedupe with a v7 install. It now depends on `@sanity/client` for the document ID helpers.
