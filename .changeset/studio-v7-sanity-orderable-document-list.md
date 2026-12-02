---
'@sanity/orderable-document-list': major
---

Support Sanity Studio v7 and drop support for Studio v5. Requires `sanity` `^6.27.0` or `^7`; studios on older versions should stay on the previous major. The document list's status indicator and tooltip now use `DocumentVersionsStatusIndicator`, `DocumentVersionsStatus` and `useDocumentVersions` instead of `DocumentStatusIndicator`, `DocumentStatus` and `useDocumentVersionInfo`, which v7 removes.
