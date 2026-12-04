---
'@sanity/sanity-plugin-async-list': patch
---

Derive `clientOptions` from `Workspace['getClient']` instead of the deprecated `SourceClientOptions` type, keeping compatibility with both Sanity v6 and v7
