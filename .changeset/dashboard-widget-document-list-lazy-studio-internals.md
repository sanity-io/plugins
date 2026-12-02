---
'sanity-plugin-dashboard-widget-document-list': patch
---

The document list widget now loads on demand with its own loading state, so the Studio preview internals it uses are no longer loaded with the dashboard config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
