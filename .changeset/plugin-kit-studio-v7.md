---
'@sanity/plugin-kit': minor
---

Add experimental, opt-in Studio v7 checks. Without opting in, linting and `verify-package` report nothing new.

Turn the lint rules on in `oxlint.config.ts`:

- `plugin-kit/studio-v7-exports` reports imports of `sanity` exports that Studio v7 moves, removes or makes `@internal`, and imports whose new path needs a later Studio v6 than the plugin's `sanity` peer range allows. `--fix` rewrites a moved import when that floor has the new path.
- `plugin-kit/sanity-ui-dependency` reports an import of `@sanity/ui`, or of an npm alias of it, unless the package lists it in `dependencies`.
- `plugin-kit/sanity-ui-styles` requires every entrypoint that uses `@sanity/ui` v4 or v5 to import its stylesheet.

Turn the `verify-package` checks on by setting `sanityPlugin.studio` to `"v6-v7"` or `"v7"` in package.json. It then checks the `sanity`, `react`, `react-dom` and `styled-components` peer ranges and `engines.node` for that target, and reports `.cjs` export targets as CommonJS output.

Experimental: try these early by turning them on. Their results are not authoritative yet: they are built on sanity releases that are not stable (6.28.0 and v7), so a rule can be slightly wrong, and a finding is a prompt to look, not a verdict. Their behaviour may change once 6.28.0 is published and once v7 is stable.

`init` and `inject` now write `react` and `react-dom` `^19.2.2` and `styled-components` `^6.1.15` peers, the ranges Studio v6 declares, instead of `^18` and `^5.2`.
