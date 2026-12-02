---
'@sanity/embeddings-index-ui': patch
---

The semantic search reference input and the Embeddings tool now load on demand with their own loading states, so the Studio internals they use are no longer loaded with the plugin config.
