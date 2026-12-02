---
'@sanity/orderable-document-list': major
---

Support Sanity Studio v7. Requires `sanity` `^6.17.0` or `^7`; studios on older versions should stay on the previous major. The document list's status indicator and tooltip now use `DocumentVersionsStatusIndicator`, `DocumentVersionsStatus` and `useDocumentVersions` instead of `DocumentStatusIndicator`, `DocumentStatus` and `useDocumentVersionInfo`, which v7 removes. Like the plugin's other imports from `sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy`, the two components only resolve on Studio v6 once a v6 release ships that entry.
