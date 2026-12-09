---
'@sanity/plugin-kit': minor
---

`verify-package` checks that `@sanity/types`, `groq` and the other packages sanity publishes with every release (`@sanity/access-ui`, `@sanity/diff`, `@sanity/mutator`, `@sanity/schema`, `@sanity/util`, `@sanity/validation` and `@sanity/vision`) range from the same floor as the plugin's `sanity` peer, in `dependencies`, `devDependencies` and `peerDependencies`: the v6 floor for a plugin that supports Studio v6 and v7, the v7 floor for a Studio v7 only plugin. A Studio on that floor then shares its copy instead of installing another one for the plugin. `init` and `inject` write `^6.27.0 || ^7.0.0` for the ones a plugin lists, or `^7.0.0` with `"sanityPlugin": {"studio": "v7"}`. Turn the check off with `"sanityPlugin": {"verifyPackage": {"sanityPackages": false}}`.
