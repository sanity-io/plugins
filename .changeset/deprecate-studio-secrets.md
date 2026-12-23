---
'@sanity/studio-secrets': minor
---

Deprecate the package, because it stores secrets in a dataset document that anyone with read access to that document can read. The package keeps working. Move your secrets to a Sanity Function with environment variables, or to your own server, and rotate them. See [how to migrate](https://github.com/sanity-io/plugins/blob/main/plugins/@sanity/studio-secrets/README.md#migrating-from-this-package).
