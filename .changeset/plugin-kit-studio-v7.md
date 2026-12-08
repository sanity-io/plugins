---
'@sanity/plugin-kit': major
---

Check plugins against Studio v6 and v7.

`verify-package`, which runs in the plugin's `build` script, checks the plugin against the Studio majors it supports, set with `sanityPlugin.studio` in package.json: `"v6-v7"`, the default, or `"v7"`. A build that passed before now fails when:

- a `react`, `react-dom` or `styled-components` peer range differs from the target's (`^19.2.2`, `^19.2.2` and `^6.1.15` for `v6-v7`; `^19.3.1`, `^19.3.1` and `^6.7.0` for `v7`), or one of them is in `dependencies`;
- the `sanity` peer range does not allow Studio v7 and some Studio v6 floor (for `v6-v7`), or is not `^7.0.0-0` (for `v7`);
- `engines.node` is not `>=24.11` for `v7`;
- an `exports` target is a `.cjs` file.

The shared oxlint config turns on two rules:

- `plugin-kit/sanity-ui-dependency` reports an import of `@sanity/ui`, or of an npm alias of it, unless the package lists it in `dependencies`.
- `plugin-kit/sanity-ui-styles` requires every entrypoint that uses `@sanity/ui` v4 or v5 to import its stylesheet. `--fix` adds the import.

To opt out, set `"sanityPlugin": {"studio": "v7"}` for a Studio v7 only plugin, turn a `verify-package` check off with `"sanityPlugin": {"verifyPackage": {"peerDependencies": false}}` (or `"esmOnly": false`), and turn a rule off with `'plugin-kit/sanity-ui-styles': 'off'` in `oxlint.config.ts`.

`plugin-kit/studio-v7-exports` is experimental and off until a plugin turns it on with `'plugin-kit/studio-v7-exports': 'error'`. It reports imports of `sanity` exports that Studio v7 moves, removes or makes `@internal`, and imports whose new path needs a later Studio v6 than the plugin's `sanity` peer range allows. `--fix` rewrites a moved import when that floor has the new path. Experimental: try it early by turning it on. Its results are not authoritative yet: it is built on sanity releases that are not stable (6.28.0 and v7), so it can be slightly wrong, and a finding is a prompt to look, not a verdict. Its behaviour may change once 6.28.0 is published and once v7 is stable.

`init` and `inject` now write `react` and `react-dom` `^19.2.2` and `styled-components` `^6.1.15` peers, the ranges Studio v6 declares, instead of `^18` and `^5.2`.
