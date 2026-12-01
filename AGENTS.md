# Agent Guide for Sanity Plugins Monorepo

Commands live in the root `package.json` scripts and CI in `.github/workflows/ci.yml`; [CONTRIBUTING.md](./CONTRIBUTING.md) covers npm trusted publishing and the release process. Add to this file only what an agent cannot infer from code, scripts or CI and that will stay true for months. Put anything else in a code comment, a skill or `CONTRIBUTING.md`.

## Environment Setup

### Node.js

Use the Node version in the `engines` field of the package you work on (`dev/test-studio` pins 24). `pnpm format`, `pnpm lint` and a full `pnpm build` load TypeScript config files through Node's native TypeScript support and need Node >= 22.18.

### pnpm and the lockfile

- Install the exact pnpm version from `packageManager` globally before regenerating `pnpm-lock.yaml`. An older global pnpm that self-switches to the pinned version leaves the lockfile's `packageManagerDependencies` block unwritten.
- `pnpm-lock.yaml` is two YAML documents (an env document, then the dependency graph). Any tool that reads it must parse multi-document YAML; a single-document parser sees no dependencies.
- pnpm does not settle on one set of optional peers for `plugins/@sanity/debug-preview-url-secret-plugin`: installs and `pnpm dedupe` that re-resolve the lockfile toggle `@vitejs/devtools` and `oxc-transform-react` in the peer suffixes of its `sanity` and `@sanity/tsdown-config` entries. Don't commit a lockfile diff that only toggles those suffixes.
- When `node_modules` is out of date, pnpm runs an implicit, non-frozen install before any script, including the nested `pnpm run` inside turbo tasks (`pnpm build`, `pretest`). That install re-resolves the Studio `next` overrides and rewrites `pnpm-lock.yaml`. Export `pnpm_config_verify_deps_before_run=false` (pnpm reads `pnpm_config_*`, not `npm_config_*`) when the lockfile must stay put. If it already happened, `git checkout pnpm-lock.yaml && pnpm install --frozen-lockfile` restores it.
- Never bypass the release-age check with `--config.minimumReleaseAge`. If an install fails on a too-new version, add the exact `name@version` to `minimumReleaseAgeExclude` in `pnpm-workspace.yaml` (see the comments there). A lockfile-rewriting install can append such entries itself for exact-pinned subdependencies; commit them, or CI's frozen install fails with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`.
- While `overrides` in `pnpm-workspace.yaml` point the Studio packages (`sanity`, `@sanity/*`, `groq`) at the `next` dist-tag, any full re-resolution (editing `overrides`, `pnpm update <pkg>`, `pnpm dedupe`) also bumps them to the newest `next` prerelease, because pnpm cannot reuse a locked version for a dist-tag. That turns a targeted dependency PR into a Studio upgrade and can fail `trustPolicy: no-downgrade` (`ERR_PNPM_TRUST_DOWNGRADE`). Either call the bump out in the PR, or resolve through a local registry proxy that serves the locked versions as `next` and rewrites tarball URLs to itself (`pnpm update <pkg> -r --registry=http://localhost:<port>/`), then confirm the lockfile gained no `localhost` or `tarball:` entries. Don't pin the overrides to an exact version instead: pnpm also applies them to `peerDependencies` ranges, and the rewritten ranges stay in the lockfile.

## Before Submitting a PR

CI builds the packages and both test studios and runs `pnpm lint`, `pnpm knip`, `pnpm test` and `pnpm test:browser`; a workflow commits `pnpm format` fixes when needed. Run `pnpm format` plus the checks your change affects before pushing. `pnpm lint` also type-checks, so there is no separate `tsc`. Run `pnpm build` first if type errors reference missing `dist/` output. `pnpm test` starts watch mode; use `pnpm test run` for a single run.

## Changesets

Every PR that changes a published package needs a changeset in `.changeset/`, one file per package, because each package's changelog is read by its own consumers. Write the summary from the consumer's perspective. Exception: a uniform monorepo-wide dependency or tooling change whose one-line summary is equally relevant to every affected package gets a single combined changeset, as Renovate's do.

### Crediting Original Authors (Ported/Migrated PRs)

`@changesets/changelog-github` credits the PR author, which for a ported PR is a bot. To credit the people who built the code:

1. Commit as the original author: `git commit --author="name <github-email>"`.
2. Add one `author: @username` line per contributor, on its own line before the summary. Thank everyone who worked on the plugin, not only the latest author. The lines are stripped from the rendered changelog.

```markdown
---
'package-name': minor
---

author: @username-one
author: @username-two

Port package-name to the Sanity plugins monorepo
```

## Pull Requests

- Open PRs as draft and apply the `✨ ai` label; `🤖 bot` is reserved for CI automation and Renovate.
- Mark a PR ready for review only after the person who requested the work has approved it.

## Development Server

`pnpm dev` starts `dev/test-studio`, a real Studio that talks to Sanity APIs. It needs a browser login with access to the configured project (`ppsg7ml5` by default); opening the URL alone is not enough. The Storybook in `dev/storybook` needs no authentication (see its README).

### Inspecting Production Builds with Vite DevTools

`pnpm devtools:test-studio` builds the test studio with Vite DevTools enabled, then starts the dev server. Open the dock in the Studio or `http://localhost:3333/__devtools/`. While it runs, `pnpm devtools:test-studio:build` in a second terminal records a new build session to compare. The first browser connection needs a one-time permission grant, prompted in the `sanity dev` terminal; trusted clients are remembered in `~/.vite/devtools/auth.json`.

## Plugins

Create a plugin with `pnpm generate "new plugin"`, or migrate one with `pnpm generate "copy plugin"` (follow the `plugin-transfer` skill). Add every new plugin to the root `README.md` `## Current Plugins` table. Use the `plugin-test-coverage` skill to expand Vitest and Playwright coverage.

### Migrating plugin styling off styled-components

vanilla-extract is the styling target for every plugin; follow the `migrate-styled-components-to-vanilla-extract` skill. Monorepo policy:

- **One plugin per PR**, so a visual regression is easy to bisect.
- **Never during a transfer.** Keep styled-components as-is in the initial port and migrate in a follow-up PR.
- **Reference implementations:** `plugins/@sanity/google-maps-input`, `plugins/sanity-plugin-workflow`, `plugins/@sanity/color-input` (dynamic styling) and `plugins/sanity-plugin-bynder-input`.

## Code Style

### Dependencies

- Declare shared studio peers (`react`, `react-dom`, `sanity`, `styled-components`) as `catalog:peer`, and always pair each with a `catalog:` devDependency. Without the devDependency pnpm satisfies the wide peer range on its own, the package drifts onto a different version, and the duplicate `react` or `sanity` breaks `pnpm lint` (`TS2322` between two `.pnpm/sanity@<version>_<hash>` paths) and `pnpm test` ("Incompatible React versions"). It also keeps the package in Renovate's catalog bumps.
- Peers that must stay in lockstep with the version we develop against use the default `catalog:` instead (e.g. `oxfmt` and `oxlint` in `@sanity/plugin-kit`). Niche one-off peers (e.g. `easymde`) and peers on other workspace packages keep explicit ranges or `workspace:^`, because changesets can't track dependents through `catalog:`.
- The `peer` catalog ranges are deliberately wider than the default catalog, and Renovate never rewrites them. Change them by hand.
- A dependency used by two or more packages goes in the default catalog and is referenced as `"dep": "catalog:"`. A package that must stay on a different major gets a named catalog.
- Bump the Studio stack (`sanity`, `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`, `@sanity/vision`, `groq`) in the catalog and in `overrides` together. Catalog-only bumps let transitive deps keep an older `@sanity/types`, which breaks dts emit with `TS2883`. Afterwards confirm the lockfile has a single `@sanity/types` version. `dev/test-studio-legacy` runs the oldest supported Studio (5.6.0, the highest v5 floor among the plugins' `sanity` peer ranges) from the separate `legacy` catalog, which Renovate leaves alone; bump it by hand when that floor moves.
- Deep equality: `dequal/lite`. Use full `dequal` only for `Map`/`Set`/typed arrays, and `react-fast-compare` only for values that can contain React elements or DOM nodes.
- Prefer `Intl` (`Intl.supportedValuesOf('timeZone')`) over time zone database packages such as `@vvo/tzdb`.

### Formatting and linting

- A lefthook pre-commit hook runs oxfmt on staged files. Skip it once with `LEFTHOOK=0 git commit`.
- The shared lint and format rules live in `@sanity/plugin-kit`; the root configs only add workspace-specific overrides.

### CSS modules

`@sanity/themer` styles its tool with `*.module.css`, built by `@tsdown/css` (Lightning CSS).

- The `X.module.css.d.ts` typings are generated and gitignored. A `TS2307` on a `.module.css` import means they haven't been generated: run `pnpm css:types`. A plugin's `prebuild` must only run its own `generate:<plugin>` script, because `cmk --clean` wipes the output directory and plugins regenerating each other's typings under parallel turbo builds would race. Don't add an ambient `declare module '*.module.css'`; it would stop typos in class names from failing lint.
- Lightning CSS scopes more than classes: `@keyframes`, `container-name`, `view-transition-class` and the idents inside `::view-transition-*()` and `:active-view-transition-type()` are hashed per file. Keep a `@container` query in the same module as the `container-name` it queries, and mark identifiers that must stay public with `:global()`.
- Class names hash the stylesheet's content, so changed styles get new names. Custom properties are not scoped; namespace them (e.g. `--themer-preview-bg`), and type an inline `style` that sets them through an interface extending `CSSProperties`, not a type assertion.

## Testing

Tests are co-located in `src/` and run against the built `dist/` output (the root `pretest` builds first). The default Vitest environment is `node`; suites opt into `jsdom` per package or per file.

## Common Issues

### Build fails with "tsgo did not generate dts file"

Declarations are generated with tsgo, which requires exported types to be portable. A `TS2883` printed above the failure means an inferred exported type references a module that isn't publicly addressable (e.g. a deep `.pnpm` path). Add an explicit type annotation at the reported site so the declaration can use a locally imported name (see `plugins/sanity-plugin-dashboard-widget-vercel/src/machines/form.ts`). Test files are part of the declaration program too, since the single `tsconfig.json` includes them.

When the `TS2883` is reported for `tsdown.config.ts` itself and names `UserConfig` from a `.pnpm/tsdown@…` path, the fix is in `pnpm-lock.yaml`, not the config. The plugin's own `tsdown` and the `tsdown` that its `@sanity/tsdown-config` links resolved to different peer variants, so the `UserConfig` that `defineConfig` returns lives in a copy the plugin can't import. A partial re-resolution can cause this. Run `pnpm dedupe` twice (through the registry proxy when the Studio `next` overrides must stay put) until each importer's `tsdown` matches its `@sanity/tsdown-config` snapshot's.

### `tsdown.config.ts`: `Promise<UserConfig[]>` does not satisfy `Promise<UserConfig>`

`@sanity/tsdown-config` overloads `defineConfig`: `reactCompiler.reactServer: true` returns `Promise<UserConfig[]>` and every other call returns `Promise<UserConfig>`. Annotate plugin configs with `satisfies Promise<UserConfig | UserConfig[]>`, not `Promise<UserConfig>` alone.

## Cursor Cloud specific instructions

- `pnpm dev` runs `sanity dev --no-auto-updates`, so it starts non-interactively at `http://localhost:3333`. No Docker, databases or other services are needed.
- Authenticate the test studio with the injected `STUDIO_AUTH_TOKEN` secret instead of an interactive login: open `http://localhost:3333/home#token=<STUDIO_AUTH_TOKEN>` (URL-encode the token). Sanity consumes the hash on load. Without it, workspaces show as "Signed out".
- Playwright e2e does not use the `#token=` hash; it seeds the token through `storageState`. See [`e2e/README.md`](e2e/README.md) for the required environment variables and the dedicated `dev/e2e-studio`.
- `pnpm knip` reports `lefthook` as an unused devDependency here, because knip follows `git config core.hooksPath`, which Cursor Cloud points away from `.git/hooks`. CI is unaffected. To reproduce CI, override it for one process: `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=.git/hooks pnpm knip`. That only helps once lefthook's hook exists in `.git/hooks`; install it once with `HOOKS=$(git config core.hooksPath); git config core.hooksPath .git/hooks && pnpm exec lefthook install --force; git config core.hooksPath "$HOOKS"`.
