---
'sanity-plugin-utils': patch
---

Derive `clientOptions` in `useImageUrlBuilder` and `useImageUrlBuilderImage` from `Workspace['getClient']` instead of the deprecated `SourceClientOptions` type, keeping compatibility with both Sanity v6 and v7
