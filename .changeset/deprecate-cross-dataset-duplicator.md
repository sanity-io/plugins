---
'@sanity/cross-dataset-duplicator': minor
---

Deprecate the plugin, because it stores a Sanity API token in a dataset document that anyone with read access to that document can use. The plugin keeps working, but now shows a deprecation notice in the Studio. Revoke the stored token, delete the `secrets.CrossDatasetDuplicator` document and [migrate to an alternative](https://github.com/sanity-io/plugins/blob/main/plugins/@sanity/cross-dataset-duplicator/README.md#migrating-from-this-plugin).
