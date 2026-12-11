---
'@sanity/plugin-kit': minor
---

Add the `plugin-kit/sanity-studio-plugin-keyword` lint rule, on in the shared `@sanity/plugin-kit/oxlint` config, which requires `sanity-studio-plugin` in the package.json `keywords` of a published (not `private`) package. Turn it off with `'plugin-kit/sanity-studio-plugin-keyword': 'off'` in the `rules` of `oxlint.config.ts`. `init` and `inject` now add `sanity-studio-plugin` to the package.json `keywords`.
