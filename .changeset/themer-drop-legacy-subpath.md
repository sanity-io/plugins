---
'@sanity/themer': major
---

Remove the deprecated `@sanity/themer/legacy` subpath. `@sanity/themer` no longer depends on `@sanity/themer-legacy`, whose `sanity` peer range stops at v6, so it installs next to Studio v7 without peer warnings.

The subpath re-exported `@sanity/themer-legacy` unchanged. To keep the legacy generator and its colors, install `@sanity/themer-legacy` and import from it instead:

```diff
-import {buildThemeFromUrl} from '@sanity/themer/legacy'
+import {buildThemeFromUrl} from '@sanity/themer-legacy'
```

To move to the current generator, use `buildTheme` from `@sanity/themer` or the `@sanity/themer/tool` Studio tool.
