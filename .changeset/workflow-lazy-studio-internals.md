---
'sanity-plugin-workflow': patch
---

The Workflow tool and the workflow state field now load on demand with their own loading states, so the Studio preview and validation internals they use are no longer loaded with the plugin config. Document ID helpers now come from `@sanity/client/csm`, which is now a dependency.
