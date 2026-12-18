# Agent Guide for Sanity Plugins Monorepo

This guide is for AI agents working on this codebase. Follow these instructions to ensure successful contributions.

> **Self-Improvement:** If you discover undocumented requirements, commands, or workflows during your work (e.g., a reviewer asks you to run something not covered here), update this file on the same PR. Keep this guide accurate and helpful for future agents.

## Quick Reference

| Task                 | Command              |
| -------------------- | -------------------- |
| Install dependencies | `pnpm install`       |
| Format code          | `pnpm format`        |
| Run linters          | `pnpm lint`          |
| Build all packages   | `pnpm build`         |
| Run tests            | `pnpm test`          |
| Run e2e smoke tests  | `pnpm test:e2e`      |
| Create e2e dataset   | `pnpm e2e:setup`     |
| Cleanup e2e datasets | `pnpm e2e:cleanup`   |
| Add changeset        | `pnpm changeset add` |
| Start dev server     | `pnpm dev`           |
| Start Storybook      | `pnpm dev:storybook` |
| Run Storybook tests  | `pnpm test:browser`  |

## Environment Setup

### Node.js Version

Use the **latest LTS** release of Node.js.

### pnpm Version

The exact pnpm version is managed via the `packageManager` field in root `package.json` (currently pnpm **v12**). You only need pnpm **v12 or later** installed globally—corepack or pnpm itself will auto-install the exact version specified.

```bash
# Enable corepack to automatically use the correct pnpm version
corepack enable

# Install all dependencies
pnpm install
```

Install the pinned version globally before regenerating `pnpm-lock.yaml`. When an older global pnpm self-switches to the pinned version, the outer shim injects `pnpm_config_pm_on_fail=ignore`, and the inner pnpm then leaves the lockfile's `packageManagerDependencies` block unwritten. Running the pinned version directly (what `pnpm/setup` does in CI) records it correctly.

Because pnpm 12 records that block, `pnpm-lock.yaml` is **two YAML documents**: a leading env document with `packageManagerDependencies`, then the dependency graph. Any tool that reads the lockfile must parse multi-document YAML; a single-document parser silently sees only the env document and concludes the project has no dependencies. This is why the `vercel` CLI must stay at `58.9.5` or newer, with the versions `pnpm install` reports as trust downgrades listed in `trustPolicyExclude`—see [`e2e/README.md`](e2e/README.md) (`Vercel studio preview`).

The dependency graph uses pnpm's v13 lockfile format (`lockfile.format: v13` in `pnpm-workspace.yaml`, experimental until pnpm 13, needs pnpm >= 12.21.0): it is written as a tab-indented JSON-style flow document with `"lockfileVersion": "13.0"`, which produces far fewer Git merge conflicts. The leading env document still says `lockfileVersion: '9.0'`. Turborepo cannot parse it (vercel/turborepo#15006) and leaves its dependency hashes empty, which is why `turbo.jsonc` lists `pnpm-lock.yaml` in `globalDependencies`. To convert a v9 lockfile without re-resolving, run `pnpm install --lockfile-only --force`. A plain `pnpm install` may leave it at `9.0`, and `--fix-lockfile` re-resolves packages. The `next` catalog is the `next` dist-tag (see below), so a re-resolving install moves `dev/test-studio` onto whatever that tag currently resolves to.

`autoDedupe: true` in `pnpm-workspace.yaml` collapses compatible duplicate versions on every non-frozen install, so the lockfile arrives deduped instead of waiting for the `Dedupe lockfile` workflow to open a follow-up PR. Frozen installs never rewrite the lockfile. It requires pnpm >= 12.6.0.

pnpm 12.6.0 doesn't settle on one set of optional peers for `plugins/@sanity/debug-preview-url-secret-plugin`. A fresh install, and any install or `pnpm dedupe` that re-resolves the lockfile, toggles `@vitejs/devtools` and `oxc-transform-react` in the peer suffixes of its `sanity` and `@sanity/tsdown-config` entries. No version changes and frozen installs are unaffected, so don't commit a `pnpm-lock.yaml` diff that only toggles those suffixes. The `Dedupe lockfile` workflow runs `pnpm dedupe` twice for the same reason.

pnpm defaults `minimumReleaseAge` to 1 day (since v11). `minimumReleaseAgeExclude` in `pnpm-workspace.yaml` lists first-party packages and closely tracked tooling that may need immediate installs, plus version-specific `name@version` pins (e.g. `yuku-core@0.18.1`) for one-off upgrades still inside that window. `minimumReleaseAgeExcludePrune` and `trustPolicyExcludePrune` drop exclude entries that no longer match anything in the tree, but only on an install that actually rewrites the lockfile—a no-op install leaves stale entries in place.

Do **not** bypass the maturity check with `pnpm add … --config.minimumReleaseAge=0` (or any other `--config.minimumReleaseAge` override). That is not allowed. If `pnpm install` fails because a needed version is too new, add that exact `name@version` to `minimumReleaseAgeExclude` instead.

A `name@version` pin is only enough when the bump is a one-off. Renovate's artifact update commits `pnpm-lock.yaml` alone, so the entries pnpm writes into `pnpm-workspace.yaml` during that install are discarded and CI's frozen install then rejects the lockfile with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`. For dependencies Renovate bumps regularly and forces from the Dependency Dashboard before the window closes, list the whole family by package name instead — the whole family, because each release pins its siblings and platform bindings to exact versions, so excluding only the package Renovate names leaves the rest flagged. That is why `motion`/`framer-motion`/`motion-dom`/`motion-utils`, `oxc-transform`/`oxc-transform-react` with their `@oxc-transform/*` and `@oxc-transform-react/*` bindings, `@tanstack/react-virtual`/`@tanstack/virtual-core`, and `styled-components` are listed by name.

pnpm also writes such entries itself: when a package that `minimumReleaseAgeExclude` already lists (e.g. `yuku-parser`) resolves to a release that pins an exact, still-too-new version of a subdependency (e.g. `yuku-core@0.18.1` and its `@yuku-core/binding-*` platform packages), a lockfile-rewriting install appends those `name@version` entries to `pnpm-workspace.yaml`. Commit them (or a scoped glob such as `'@yuku-core/*'` for a family of platform binaries) with a short dated comment—`pnpm install --frozen-lockfile` in CI re-verifies the lockfile against `minimumReleaseAge` and fails with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION` if the lockfile pins a too-new version that is not excluded. `minimumReleaseAgeExcludePrune` removes the exact entries once they age out.

## Before Submitting a PR

Run these commands in order. **All must pass** or CI will fail:

```bash
# 1. Format code (oxfmt)
pnpm format

# 2. Run linters (oxlint)
pnpm lint

# 3. Check for unused files, dependencies and exports (knip)
pnpm knip

# 4. Build all packages
pnpm build

# 5. Run tests
pnpm test
```

### Required: Add Changesets

Every PR that changes published packages **must** include changesets. **Important:** Create a separate changeset file for each plugin you modify.

The Changesets setup (`.changeset/config.json`, the `@changesets/*` versions, the `changeset`/`release` scripts and `.github/workflows/release.yml`) matches sanity-io/ui's; only the changelog `repo` differs. `"format": "oxfmt"` makes Changesets format the changesets and changelogs it writes with the repo's oxfmt config, and `"bumpVersionsWithWorkspaceProtocolOnly": true` keeps it from rewriting internal ranges that don't use `workspace:` (like the intentionally wide `sanity-plugin-internationalized-array` peer of `@sanity/sfcc`).

#### Why Separate Changesets?

Each plugin has its own changelog that consumers read. A combined changeset would pollute individual plugin changelogs with irrelevant information. For example, `@sanity/code-input`'s changelog should not mention workflow-specific changes.

**Exception — uniform monorepo-wide dependency or tooling changes:** when one change applies identically to many packages and the summary is a single line that is equally relevant to every affected package (for example bumping a shared dependency or switching a shared build setting), use a single combined changeset listing all affected packages. Each package's changelog renders only that one relevant line either way, so nothing gets polluted, while dozens of identical files would only add noise. This matches existing practice: Renovate's dependency-update changesets are combined, as are manual monorepo-wide bumps (for example the `styled-components` update in GH-1878).

#### How to Add Changesets

**Option 1: Manual Creation (Recommended for Multiple Plugins)**

Create individual `.md` files in `.changeset/` directory:

```markdown
---
'plugin-name': patch
---

Brief description of the change specific to this plugin
```

**Example:** If you modified 3 plugins, create 3 files:

```bash
# .changeset/code-input-fix.md
---
"@sanity/code-input": patch
---

Fix input border styling with v2 theme API

# .changeset/workflow-hooks.md
---
"sanity-plugin-workflow": patch
---

Replace deprecated useTimeAgo hook with useRelativeTime

# .changeset/markdown-theme.md
---
"sanity-plugin-markdown": patch
---

Migrate to v2 theme API for color properties
```

**Option 2: Interactive CLI (For Single Plugin)**

```bash
pnpm changeset add
```

Follow the prompts to:

1. Select **one** package that changed
2. Choose the version bump type (patch/minor/major)
3. Write a summary of changes **specific to that package**
4. Repeat for each modified package

#### Changeset Guidelines

- **Scope**: Each changeset should only mention changes relevant to that specific plugin
- **Clarity**: Write from the consumer's perspective—what do they need to know?
- **Version bumps**:
  - `patch`: Bug fixes, dependency updates, internal refactors
  - `minor`: New features, non-breaking API additions
  - `major`: Breaking changes
- **Format**: Use clear, concise language without technical jargon when possible

#### Bad vs Good Examples

❌ **Bad** (combined changeset):

```markdown
---
'@sanity/code-input': patch
'sanity-plugin-workflow': patch
---

- Migrated to v2 theme APIs
- Replaced useTimeAgo with useRelativeTime
- Fixed input styling
```

_Problem: Workflow's changelog will say "Fixed input styling" which is irrelevant_

✅ **Good** (separate changesets):

```markdown
# .changeset/code-input-theme.md

---

## "@sanity/code-input": patch

Migrate to v2 theme API for input styling

# .changeset/workflow-hooks.md

---

## "sanity-plugin-workflow": patch

Replace deprecated useTimeAgo hook with useRelativeTime
```

_Each plugin's changelog only shows relevant changes_

#### Crediting Original Authors (Ported/Migrated PRs)

When you port or migrate someone else's PR (for example, bringing a community PR from a legacy single-plugin repo into this monorepo), make sure the **original author gets the credit** in the changelog — not the bot or whoever opened the port PR.

Two things are required:

1. **Author the commits as the original author** so Git authorship is preserved:

   ```bash
   git commit --author="their-name <their-github-email>" -m "..."
   ```

2. **Add `author:` directives to the changeset summary.** Changelogs are generated by `@changesets/changelog-github`, which otherwise credits the PR author — the `🤖 bot` for a ported PR. An `author:` (or `user:`) line on its own line overrides this and is stripped from the rendered text. Add one line per contributor to thank **everyone** who worked on the plugin, not just the latest author ([multiple authors are supported](https://github.com/changesets/changesets/blob/c2db1dd5d2da6c6eb514d86bbe05cbb7227b067f/packages/changelog-github/src/index.test.ts#L229-L243)). Use GitHub usernames and always include the leading `@`:

   ```markdown
   ---
   '@sanity/table': minor
   ---

   author: @stipsan
   author: @rexxars

   Port @sanity/table to the Sanity plugins monorepo
   ```

## CI Checks

The CI pipeline runs on every PR:

| Job                | What it checks                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| **build**          | `pnpm build` - All packages compile successfully                                                       |
| **lint**           | `pnpm lint --format github` - CSS module typings are current, CSS passes stylelint, code passes oxlint |
| **knip**           | `pnpm knip` - No unused files, dependencies or exports                                                 |
| **test**           | `pnpm test` - All tests pass (runs after build + lint)                                                 |
| **storybook-test** | `pnpm test:browser` - Every story renders in headless Chromium                                         |

Note on **knip**: in-file usage keeps an exported type "used" (`ignoreExportsUsedInFile`), so removing a type assertion or annotation that was the last reference to an exported type will make knip start flagging that export. Run `pnpm knip` after refactors that remove type references.

### Lint Specifics

- **oxlint**: Type-aware linting with `--deny-warnings` (warnings are errors). React Compiler rules run natively via the [React Compiler vendored into oxlint](https://oxc.rs/blog/2026-08-18-react-compiler-support.html); the root `oxlint.config.ts` enables all of them (stricter than the plugin-kit preset) since this monorepo builds plugins with React Compiler.
- **TypeScript type checking** is included in `pnpm lint` via oxlint — no separate `tsc` needed
- **stylelint** lints every `*.css` file (`pnpm lint:css`, part of `pnpm lint`) with the `@sanity/plugin-kit/stylelint` preset: `stylelint-config-recommended` plus `stylelint-config-css-modules`, formatting rules off since oxfmt owns formatting. The root `stylelint.config.mjs` imports and spreads the preset; it is `.mjs` on purpose, as stylelint loads `.ts` configs through the TypeScript compiler API that TypeScript 7 does not ship. stylelint 17 has no GitHub formatter, so the CI lint job registers `.github/problem-matchers/stylelint.json` to turn its default output into annotations.
- Run `pnpm lint:fix` to auto-fix issues when possible (regenerates the CSS module typings, then stylelint and oxlint with `--fix`)

## Testing

The monorepo uses [Vitest v5](https://vitest.dev) for testing.

### Running Tests

```bash
# Run all tests (non-watch mode)
pnpm test run

# Run tests in watch mode (default vitest behavior)
pnpm test

# Update snapshots
pnpm test -u
```

### Writing Tests

Tests are co-located with source code in the `src/` directory:

- Test files use `.test.ts` or `.spec.ts` extensions
- Each plugin has a minimal `vitest.config.ts` that inlines `vitest-package-exports`
- All plugins include a package exports test using `vitest-package-exports` to verify all exports are valid

When creating a new plugin with `pnpm generate`, test files are automatically created. The root `vitest.config.ts` uses glob patterns to automatically discover all plugins, so new plugins are included without manual configuration.

Example test file (`src/index.test.ts`):

```ts
import {fileURLToPath} from 'node:url'

import {expect, test} from 'vitest'
import {getPackageExportsManifest} from 'vitest-package-exports'

test('package exports', {timeout: 30_000}, async () => {
  const manifest = await getPackageExportsManifest({
    importMode: 'dist',
    cwd: fileURLToPath(import.meta.url),
  })

  expect(manifest.exports).toMatchInlineSnapshot()
})
```

#### Test Timeouts

Always use the options object syntax for timeouts, placing it as the second argument:

```ts
// Correct - options object as second argument
test('my test', {timeout: 30_000}, async () => {
  // ... test code
})

// Wrong - timeout as third argument (deprecated style)
test('my test', async () => {
  // ...
}, 30000)
```

Use numeric separators (`30_000` instead of `30000`) for readability.

### Test Configuration

- Root `vitest.config.ts` uses glob patterns `['plugins/@sanity/*', 'plugins/sanity-plugin-*']` to automatically find all plugin projects
- Individual plugins have minimal `vitest.config.ts` starting with just inline deps configuration for vitest-package-exports
- Plugins can expand their vitest configs and test suites over time as needed (unit tests, integration tests, etc.)
- Tests run against built `dist/` output after `pnpm build`
- Snapshots are generated with `pnpm test -u`
- Root Vitest sets `SC_DISABLE_SPEEDY=false` so styled-components keeps its fast CSSOM injection path under jsdom (upstream disables it when `NODE_ENV !== 'production'`, which makes first mounts of styled-heavy trees slow enough to trip default timeouts). Same approach as [sanity#13675](https://github.com/sanity-io/sanity/pull/13675).
- For plugins with CSS modules: set `css: {include: [/\.module\.css$/]}` in the plugin's `vitest.config.ts`, so Vite compiles the modules and a namespace import reads the class names instead of `undefined` — see `CSS modules` below
- For suites that use `@testing-library/jest-dom`: register its matchers in the setup file with `expect.extend(matchers)` from `@testing-library/jest-dom/matchers`, and get their types from `/// <reference types="@testing-library/jest-dom/vitest" />` (see `plugins/@sanity/presets/src/test/setup.ts`), as sanity-io/ui does. Don't import the `@testing-library/jest-dom/vitest` entry: it extends whichever vitest pnpm links next to jest-dom, which can be a different copy than the one running the tests.

## Pull Request Workflow

### 1. Create as Draft PR First

Always open PRs as **draft** initially. The prompter (person who requested the work) reviews first before marking ready for team review.

### 2. Apply the "✨ ai" Label

**All PRs created by AI agents must be labeled with "✨ ai".** This label helps the team identify AI-created PRs and ensures proper tracking and review workflows. Do not use `🤖 bot` — that label is reserved for PRs opened by CI automations and Renovate, not AI agents.

When creating or updating a PR, always ensure the `✨ ai` label is applied.

### 3. Move Out of Draft

Once the prompter approves, convert from draft to ready-for-review so the team can review.

### 4. Merge Process

After approval, PRs merge to `main`. The release workflow automatically:

1. Creates a "Version Packages" PR that bumps versions
2. When that PR merges, packages publish to npm with provenance

## Development Server

### Starting the Test Studio

```bash
pnpm dev
```

This starts the Sanity Studio at `http://localhost:3333`.

### ⚠️ Authentication Required

The test studio is a real Sanity Studio that connects to Sanity APIs. You must:

1. Have a Sanity account
2. **Log in via the browser** when prompted
3. Have access to the configured project (`ppsg7ml5` by default)

Simply accessing `http://localhost:3333` is not enough—the studio requires browser-based Sanity authentication to function.

### Inspecting Production Builds with Vite DevTools

The test studio can run with [Vite DevTools](https://devtools.vite.dev) enabled, which lets you inspect the output of `sanity build` runs (module graph, chunks, plugin timings, bundle treemaps, session diffing) from inside a long-running `sanity dev` server—no restart needed.

```bash
# Builds the test studio with devtools enabled, then starts the dev server
# (so there's a build session to inspect right away)
pnpm devtools:test-studio
```

Open `http://localhost:3333` and use the Vite DevTools dock to explore the recorded Rolldown build session, or open the full-page DevTools UI directly at `http://localhost:3333/__devtools/`. See the [DevTools for Rolldown features guide](https://devtools.vite.dev/rolldown/features.html) for how to use the module graph, chunk, asset, and plugin panels.

The first time a browser connects, the dock asks for a one-time permission grant (a prompt in the `sanity dev` terminal, or a manual auth URL printed there). Trusted clients are remembered in `~/.vite/devtools/auth.json`.

To inspect a **new** build after making changes—while `pnpm devtools:test-studio` is still running—run in a second terminal:

```bash
# Creates a fresh build session that shows up in the running DevTools dock
pnpm devtools:test-studio:build
```

Sessions can be compared against each other in the DevTools UI to diff bundle changes.

How it works:

- Both commands set `ENABLE_VITE_DEVTOOLS=true`, which makes `dev/test-studio/sanity.cli.ts` add the `DevTools()` Vite plugin and enable `build.rolldownOptions.devtools`
- Build sessions are written to `dev/test-studio/node_modules/.rolldown` (gitignored)
- The flag is declared in `dev/test-studio/turbo.jsonc` so turbo-cached builds are invalidated when it changes (and so turbo's strict env mode passes it through to `pnpm dev`)
- Enabling devtools makes `sanity build` noticeably slower; that's why it's opt-in via the env flag

### Initial-load bundle analysis with `@rolldown/perf-kit`

[`@rolldown/perf-kit`](https://rolldown.rs/in-depth/perf-kit) (a `dev/test-studio` devDependency) reads the Rolldown build report and ranks what each import keeps in the test studio's initial load. Run from the repo root:

```bash
pnpm perf-kit:build             # sanity build with sourcemaps + the build report, then sets dev/test-studio as the target
pnpm perf-kit graph             # modules ranked by the bytes that deferring their import removes from the initial load
pnpm perf-kit what-if <module>  # the exact modules and bytes a deferral frees; several modules are priced as one plan
pnpm perf-kit cut <module>      # the fewest imports to make dynamic when several paths reach a module
pnpm perf-kit why <module>      # its direct importers and one chain from the entry
pnpm perf-kit help              # every command, and the path of perf-kit's own AGENTS.md (the manual for agents)
```

- `perf-kit:build` sets `ENABLE_PERF_KIT=true`, which makes `dev/test-studio/sanity.cli.ts` add `build.sourcemap` and `build.rolldownOptions.devtools: {mode: 'report'}`. Other builds get neither. The flag is declared in `dev/test-studio/turbo.jsonc` like `ENABLE_VITE_DEVTOOLS`.
- `<module>` is an id as `graph` prints it: workspace plugin files by absolute path, packages like `katex/dist/katex.mjs`.
- The build keeps auto-updates on, like a deployed studio, so `sanity`, `@sanity/vision`, `react`, `react-dom` and `styled-components` load from the import map and the graph shows what the config and plugins add on top of the Studio.
- To compare two builds, copy `dev/test-studio/node_modules/.rolldown/report/dist/module-graph.json` aside, rebuild, then run `pnpm perf-kit graph-diff --against <copy>`.
- Sizes are rendered bytes before minification. They are leads, not measurements. perf-kit's browser commands (`scan`, `coverage`) need Chrome and a signed-in studio, so they are not wired up here.
- perf-kit keeps its state in `dev/test-studio/.perf-kit/`, which is gitignored.

### React production profiling

`dev/test-studio/sanity.cli.ts` enables React production profiling on Vercel preview and production deployments (`VERCEL_ENV === "preview" || VERCEL_ENV === "production"`). During `sanity build`, it aliases `react-dom/client` → `react-dom/profiling`, emits production source maps, and disables identifier mangling so React DevTools can profile and show readable component names. While that profiling path is active it also sets `deployment.autoUpdates: false`, because auto-updates vendor builds hardcode `react-dom-client.production.js` and would bypass the profiling alias.

React profiling is already available in the development build from `pnpm dev`. `VERCEL_ENV` is listed in `dev/test-studio/turbo.jsonc` so Turbo cache keys differ between Vercel and non-Vercel builds.

### Storybook

`dev/storybook` is a React Storybook set up like sanity-io/ui's `apps/storybook`, next to the other dev apps, with stories in `dev/storybook/stories/<plugin>/` (see its `README.md`). `pnpm dev:storybook` serves it at `http://localhost:6006` without Sanity authentication, `pnpm test:browser` renders every story in headless Chromium through the Storybook Vitest addon (the `storybook-test` CI job), and `pnpm storybook:build` writes the static build to `dev/storybook/storybook-static`. Install the browser once with `pnpm --filter plugins-storybook exec playwright install chromium`. The preview imports `@sanity/ui/styles.css` because the published `@sanity/ui` dist doesn't import its own CSS, and Vite compiles the `*.module.css` source that workspace plugins resolve to. Like the other `dev/*` apps, it's skipped by `pretest` and the CI build job.

### `@sanity/ui` v5 (`ui5`)

`sanity` renders the `@sanity/ui` v5 alpha next to v4, aliased as `ui5` (`"ui5": "npm:@sanity/ui@<version>"`). `dev/test-studio` depends on the same alias, pinned to the exact version `sanity` depends on, so that both resolve one instance and one stylesheet. Renovate leaves it alone (a `packageRules` entry in `.github/renovate.json`), so bump it by hand when the Studio's `ui5` moves. The test studio's **UI v5** tool (`/home/ui5`, `dev/test-studio/src/themer/ui5`) explores how far Themer's themes reach into v5, and flags when the two versions drift.

## Creating a New Plugin

Use the generator:

```bash
pnpm generate "new plugin"
```

When adding a new plugin, also update the root `README.md` `## Current Plugins` table so the monorepo plugin list stays current.

Or to migrate an existing plugin:

```bash
pnpm generate "copy plugin"
```

Both generators ask which Studio versions the plugin supports. **Studio v7 and v6** (the default) takes the shared peers from `catalog:peer` and adds the example to both `dev/test-studio` and `dev/test-studio-legacy`. **Studio v7 only** takes them from `catalog:peer-next-major` and adds the example to `dev/test-studio` alone, because `dev/test-studio-legacy` runs Studio v6.

For agent-specific transfer guidance, use the `plugin-transfer` skill in `.agents/skills/plugin-transfer/SKILL.md`.

For expanding Vitest + Playwright coverage for a plugin, use the `plugin-test-coverage` skill in `.agents/skills/plugin-test-coverage/SKILL.md`.

When migrating a plugin, agents should ensure:

- `README.md` from the original repository is preserved, but cleaned up for the monorepo:
  - Remove stale standalone-repo sections such as `## Develop & test` (usually references `@sanity/plugin-kit`) and `### Release new version` (references the original repo's release workflow / semantic-release). Building, testing, and releasing are handled centrally by the monorepo.
  - Remove links to old/forked versions (e.g. "for the v2 version, see this other repo").
  - Do not reference a specific Sanity Studio major: drop mentions of the current latest major (e.g. "Sanity Studio v6", which ages quickly) and of long-gone majors like v3. Reword to be version-agnostic (e.g. "maintained by Sanity.io"); only mention a version when truly necessary, at most as `v2 - legacy`, and usually not at all.
  - Add the Sanity Studio badges under the title, like every plugin README here: one per major the `sanity` peer range allows, v6 then v7, in the markdown `turbo/generators/templates/README.md.hbs` writes. Each badge reports the plugin's status on that major's are-we-vX-yet site, so these are the exception to the rule above.
- `LICENSE` from the original repository is preserved when it credits authors beyond Sanity.io alone (the copy-plugin generator removes it by default); if kept, update the copyright year(s) to the current year
- A test-studio example is present and wired in `dev/test-studio/sanity.config.ts`
- `.github/CODEOWNERS` is not updated unless explicitly requested
- The transfer includes a **major** changeset
- Only monorepo-required plugin config files are maintained (`package.json`, `tsdown.config.ts`, `tsconfig.json`, `vitest.config.ts`)

### Migrating plugin styling off styled-components

CSS Modules are the styling target for every plugin (see `CSS modules` below). To migrate an
existing plugin off `styled-components`, use the `migrate-styled-components-to-css-modules` skill in
`.agents/skills/migrate-styled-components-to-css-modules/SKILL.md`. Monorepo policy for those
migrations:

- **One plugin per PR.** A migration must be reviewable and easy to bisect if a visual regression
  slips through.
- **Never during a transfer.** Keep styled-components as-is in the initial port; migrate in a
  dedicated follow-up PR (see the `plugin-transfer` skill above).
- **Reference implementations** to compare against: `plugins/@sanity/themer` (the reference
  setup), `plugins/@sanity/google-maps-input`, `plugins/sanity-plugin-workflow`,
  `plugins/@sanity/color-input`, and `plugins/@sanity/scheduled-publishing`.
  `@sanity/color-input` is the dynamic-styling example (one class per variant, namespaced custom
  properties set from typed inline styles, `useTheme_v2()`).

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed instructions on:

- Setting up npm trusted publishing (different process for new vs existing packages)
- Creating initial release changesets
- Migrating existing plugins

### Trusted Publishing Quick Reference

**For brand new packages (not yet on npm):**

- Use the "Setup a new npm package with Trusted Publishing" GitHub Actions workflow
- Then run locally: `npm trust github <package-name> --file=release.yml --repository=sanity-io/plugins` (requires npm >= 11.10.0)

**For existing packages (already on npm):**

- ⚠️ DO NOT use the setup workflow
- Run: `npm trust github <package-name> --file=release.yml --repository=sanity-io/plugins` (requires npm >= 11.10.0)

## Code Style

### Dependencies

**Declare `peerDependencies` with the `peer` catalog**

Peer dependency ranges are centralized in the `peer` named catalog in `pnpm-workspace.yaml`. In a package's `peerDependencies`, reference them as `catalog:peer`:

```jsonc
"peerDependencies": {
  "react": "catalog:peer",
  "react-dom": "catalog:peer",
  "sanity": "catalog:peer"
}
```

The catalog only holds peers shared across many packages (`react`, `react-dom`, `sanity`, `styled-components`). Keep explicit ranges instead of adding catalog entries for:

- **Niche one-off peers** used by a single package (e.g. `easymde` in `sanity-plugin-markdown`)
- **Peers on other workspace packages**, which keep the `workspace:^` protocol (e.g. `@sanity/dashboard` in the dashboard widgets) or an explicit range when older majors are intentionally supported (e.g. `sanity-plugin-internationalized-array` in `@sanity/sfcc`) — changesets can't track dependents through `catalog:` references

Exception: peers that must stay in lockstep with the version we develop against reference the **default** catalog (`catalog:`) instead of `catalog:peer` — e.g. `@sanity/pkg-utils`, `oxfmt` and `oxlint` in `@sanity/plugin-kit`, where the shared configs may rely on rules and features that ship in a new minor. A wider `catalog:peer` range would let consumers pair plugin-kit with versions missing those features.

Note that the `peer` catalog entries are intentionally wider than the default catalog's (e.g. `react: ^19.2` vs `^19.2.7`): the default catalog pins what we develop against, the `peer` catalog declares what consumers may use. Renovate is configured (a `packageRules` entry in `.github/renovate.json` disables the `pnpm.catalog.peer` depType) to never rewrite these ranges — changing a peer range is a deliberate, manual decision.

**Every `catalog:peer` peer also needs a `catalog:` dev dependency**

Because the `peer` catalog ranges are wide, a package that lists `react` (or `react-dom`, `sanity`, `styled-components`) only in `peerDependencies` leaves pnpm free to satisfy that peer itself via `autoInstallPeers`. pnpm resolves it against the wide range and keeps whatever the lockfile already had, so the package silently drifts onto a different version than the rest of the workspace. That duplicate then splits everything downstream of it: a second `react` produces a second `sanity` instance, which breaks `pnpm lint` with `TS2322` "Type … is not assignable to type …" between two `.pnpm/sanity@<version>_<hash>` paths, and breaks `pnpm test` with React's "Incompatible React versions" invariant.

Always pair the peer with a dev dependency on the default catalog so the workspace resolves a single copy:

```jsonc
"devDependencies": {
  "react": "catalog:"
},
"peerDependencies": {
  "react": "catalog:peer"
}
```

This also keeps Renovate's catalog bumps applying to the package — a peer-only declaration is invisible to them, so the package is left behind on the old version and omitted from the bump's changeset.

**Always use `lodash-es` instead of `lodash`**

When working with lodash utility functions, always use the `lodash-es` package instead of `lodash`. The `lodash-es` package is the ES module version that supports tree-shaking and works correctly with modern build tools.

```bash
# Correct
pnpm add lodash-es

# Wrong
pnpm add lodash
```

**Deep equality: `dequal/lite` via the catalog**

For deep equality use `import {dequal} from 'dequal/lite'` (`dequal` is in the catalog). Every prior comparator in this repo (`deep-equal`, `fast-deep-equal`, `react-fast-compare`, `JSON.stringify(a) === JSON.stringify(b)`) benchmarked equal or slower on the JSON payloads plugins compare and cost more bytes; `dequal/lite` returns the same verdicts on plain JSON (see [sanity#14501](https://github.com/sanity-io/sanity/pull/14501) for the same consolidation in the Studio). Reach for full `dequal` only when the values hold `Map`/`Set`/typed arrays, and for `react-fast-compare` only when comparing values that can contain React elements or DOM nodes.

**Catalog shared dependencies**

When a dependency is used by more than one package (two or more), manage its version in the pnpm [catalog](https://pnpm.io/catalogs) instead of repeating a literal range in each `package.json`:

1. Add the dependency and its version range to the default `catalog:` in `pnpm-workspace.yaml`.
2. Reference it from each `package.json` as `"dep-name": "catalog:"`.
3. Shared studio peers (`react`, `react-dom`, `sanity`, `styled-components`) use the named `peer` catalog (`catalog:peer`) — see above. For other cases where one package must stay on a different major than the rest, add a named catalog and reference it with `catalog:<name>`.

Leave niche one-off peers and `workspace:` protocol deps as they are. `pnpm add` runs with `catalogMode: prefer` (set in `pnpm-workspace.yaml`), so adding a dependency that already exists in a catalog reuses the catalog version automatically. pnpm has no built-in "used N times" enforcement, so apply this rule whenever you add or move shared dependencies.

**Upgrading the Sanity Studio monorepo (`sanity`, `@sanity/*`, `groq`)**

When bumping the Studio stack (e.g. `^6.5.0` → `^6.6.0`):

1. Leave the `next` catalog entries as the `next` dist-tag. Do not pin them. The overrides point at `catalog:next`, and `dev/test-studio` takes `groq` from `catalog:next` directly, so a lockfile update follows the tag for `sanity`, `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`, `@sanity/vision`, and `groq` together.
2. Overrides pin those packages to `catalog:next` for the whole workspace, except `groq`, which has no override: sanity v7 does not depend on it, and `@sanity/sdk`, `@sanity/codegen` and `sanity-plugin-media` request `groq` 6.x, which resolves to the 6.x copy the legacy studio aliases. `test-studio-legacy>sanity` and `test-studio-legacy>@sanity/vision` stay on `catalog:legacy` (6.27.0). `sanity@6>` (and `@sanity/mutator@6>`, `@sanity/schema@6>`, `@sanity/util@6>` for `@sanity/types`) keep that package's own dependencies on 6.27.0, because `parent>child` only covers direct deps. `@types/node` and `tsx` stay overridden to `catalog:`.
3. After `pnpm install`, confirm the workspace resolves those packages to one prerelease (the lockfile's resolution of the dist-tag), and that `dev/test-studio-legacy/node_modules/sanity` is 6.27.0. A second copy inside the `catalog:next` tree breaks dts emit with `TS2883`.
4. Fix any new document-operation disable reasons (e.g. `TARGET_NOT_FOUND`) by mapping them to Sanity's structure locale keys (`action.*.disabled.*`), not by reusing an unrelated tooltip string.
5. Add a **separate** changeset per published package whose `package.json` or runtime code changed.

**The `next` catalog is the `next` dist-tag**

`catalog:next` sets `sanity`, `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`, `@sanity/vision`, and `groq` to the `next` dist-tag, which sanity-io/sanity publishes from its `main` (Studio v7). It is not a pinned version. `scripts/pnpm-catalogs/src/nextCatalogDistTag.ts` states two separate facts, each with its own test: `NEXT_CATALOG_DIST_TAG` (`next`) is the tag every `next` entry must be, and `STUDIO_V7_IS_GENERALLY_AVAILABLE` (`true`, since sanity 7.0.0 is `latest`) says whether v7 is GA, checked against the `sanity` that `dev/test-studio` locks (a 7.0.0 prerelease means not GA). The catalog's tag does not depend on it. The same tests lock `peer-next-major` and `legacy`; only Cody changes those two. Renovate leaves `pnpm.catalog.next`, `pnpm.catalog.legacy` and `pnpm.catalog.peer-next-major` alone (`enabled: false`), so it cannot re-pin them in a pull request whose only delta is `pnpm-workspace.yaml` and the lockfile.

`sanity build` with auto-updates checks the installed `sanity` and `@sanity/vision` against the auto-updates CDN. The check uses the version the lockfile resolved, not the catalog string. A prerelease the CDN does not have yet fails that build in unattended mode. Leave `autoUpdates` enabled. A non-frozen install re-resolves the tag, including the generator's post-install, and the prerelease it lands can be one the CDN has not published yet, or one that fails `trustPolicy: no-downgrade`. Frozen installs use the lockfile. After a resolution change, confirm the lockfile holds a single copy of that prerelease for each (`@sanity/diff` included) plus the legacy 6.27.0 copy. `groq` has both: the prerelease for `dev/test-studio`, and a 6.x copy for the packages that request 6.x. `dev/test-studio`'s `ui5` alias follows the `@sanity/ui` v5 alpha that the resolved `sanity` depends on.

**Sanity Studio v7**

Studio v7 work targets `main`, in this repo and in sanity-io/sanity. The monorepo installs and typechecks the v7 `sanity` that `catalog:next` resolves to, so an editor sees those types with no tsconfig `paths`. Typechecking other Studio versions is parked.

- `dev/test-studio-legacy` is the exception. `test-studio-legacy>sanity` and `test-studio-legacy>@sanity/vision` stay on `catalog:legacy` (exactly 6.27.0), and `legacyStudioAliases.ts` (`resolve.alias` in `sanity.cli.ts`) points the bundle at that copy. It is left out of `pnpm lint`: there are no tsconfig `paths`, so typechecking it would mix its sanity 6.27.0 with the v7 types the plugins resolve. It does not depend on or register `@sanity/themer`.
- Plugin packages, `dev/test-studio`, and `dev/e2e-studio` typecheck against the overridden v7 `sanity`. `dev/test-studio` keeps `@sanity/themer` and the UI v5 tool. `@sanity/themer`'s peer is `catalog:peer-next-major`.

What else to know:

- The default catalog's `sanity`, `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`, `@sanity/vision` and `groq` stay `^6.28.0`. The installed copy of those except `groq` is the `catalog:next` override, not that range. `groq` has no override, so a `^6` request stays on 6.x.
- The `peer` catalog's `sanity` range is `^6.27.0 || ^7.0.0-0`: Studio v5 is not supported, and 6.27.0 is the first v6 release with `sanity/i18n` and the five private entries below, so every plugin resolves on both majors. Plugins that import the i18n runtime (`useTranslation`, `defineLocaleResourceBundle`, `Translate`, …) must import it from `sanity/i18n` (v7 no longer exports it from the root, sanity-io/sanity#16078).
- v7's public `sanity` runtime is the small stable surface (`defineType`, `useClient`, `useFormValue`, `set`/`unset`/`insert`, `FormBuilder`, `useColorSchemeValue`, `useWorkspaceSchemaId`, `DocumentStatus`, `DocumentStatusIndicator`, `useDocumentVersionInfo`, `PatchEvent`, `useSchema`, `UserAvatar`, `typed`, …). Everything else that plugins used (`getPublishedId`, `Preview`, `useEditState`, …) is `undefined` at runtime and typed `never` on the public entry; type-only names can be tombstoned too. Check a name's home in the published `.d.ts` files instead of going by an older list: a `never` tombstone means it moved. Since sanity-io/sanity#16825 every private name lives on exactly one of five entries under `sanity/_dangerously_use_private_internals_that_do_not_follow_semver`, with no aliases between them:
  - the base entry, for what a plugin definition may load eagerly (`getPublishedId`, `useActiveWorkspace`, `useRelativeTime`, `TextWithTone`, …);
  - `/lazy`, for form, diff, presence, preview and document-state internals (`Preview`, `useEditState`, `useDocumentOperation`, `useValidationStatus`, `MemberField`, `DiffFromTo`, `ChangeIndicator`, …);
  - `/structure`, for document-pane internals (`useDocumentPane`, `DocumentPaneProvider`, `DocumentInspectorHeader`; tombstoned on the public `sanity/structure`, which exports the Structure Builder classes such as `ListBuilder` and `DocumentBuilder` again);
  - `/router` (`encodeJsonParams`, …) and `/cli`.

  React contexts such as `PaneRouterContext` and `RouterContext` come from `sanity/_singletons`. `pathToString`/`stringToPath` stay imported from `sanity` on every major; `toString` from `@sanity/util/paths` is not a drop-in replacement, since it treats a nested segment named `true`, `false` or `null` differently. `/lazy` and `/structure` are for lazily loaded code only, since sanity's shell-load test fails when the studio shell reaches them: a plugin definition, schema or field action must reach them through `lazy()` (a `X.lazy.ts` file that re-exports the component as `default`, rendered inside a `Suspense` wrapper such as `plugins/@sanity/google-maps-input/src/lazyComponents.tsx`, so exported components stay plain function components) or a dynamic `import()` in a handler, never statically. `pnpm check:lazy-internals` (run by the CI build job after the build) walks each package's built entries and fails when one statically reaches `/lazy` or `/structure`, unless the package and entry are on its `ALLOWED` list. Every allowed entry names its follow-up ticket, each eager import carries a one-line comment naming it, and the check fails once an allowed entry is no longer needed.

- Runtime `dependencies` on `@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util` and `groq` use `catalog:`. The default catalog publishes them as `^6.28.0`, so a v7 studio gets its own 6.x copy of those packages inside the plugin. There is no `studio` catalog. In this repo the overrides still install the `catalog:next` prerelease. `catalog:peer` (`sanity` `^6.27.0 || ^7.0.0-0`) and `catalog:peer-next-major` (`sanity` `^7.0.0-0`) are unchanged.
- Tests that stub a moved helper must `vi.mock` the private entry the component imports, not `'sanity'`.
- Some private-entry hooks return types the entry doesn't export (`useDocumentValues`'s `LoadableState`, `createHookFromObservableFactory`'s `ReactHook`/`LoadingTuple`), so exported wrappers fail dts emit with `TS4023`/`TS2883`. Annotate them, e.g. `ReturnType<typeof useDocumentValues<T>>` (see `plugins/sanity-plugin-mux-input/src/hooks`).
- `pnpm test:e2e` on v7 logs more "A form component … suspended without a <Suspense> boundary" warnings than it did on v6 (also on plain fields of the `mediaProduct` and `mediaPage` documents). They don't fail the suite, and v6 already logged them for `lesson`, so don't treat one on those documents as a plugin regression.

**`dev/test-studio-legacy` runs sanity 6.27.0**

The `legacy` catalog pins `sanity` and the packages it keeps in lockstep (`@sanity/mutator`, `@sanity/schema`, `@sanity/types`, `@sanity/util`, `@sanity/vision`, `groq`) to exactly 6.27.0, the oldest v6 the peer range allows. Bump them together, by hand, only when that floor moves. `test-studio-legacy>sanity` and `test-studio-legacy>@sanity/vision` opt that studio out of the `catalog:next` pin. `sanity@6>@sanity/mutator`, `sanity@6>@sanity/schema`, `sanity@6>@sanity/types`, and `sanity@6>@sanity/util` keep sanity 6.27.0's own dependencies there. `@sanity/mutator@6>@sanity/types`, `@sanity/schema@6>@sanity/types`, and `@sanity/util@6>@sanity/types` stop those packages' types from following the global pin. `@sanity/validation@6` gets the same treatment for schema, types, and util, because validation 6.27.0 is a dependency of sanity 6.27.0 and would otherwise install the `catalog:next` copies. `legacyStudioAliases.ts` (in `sanity.cli.ts`) retargets plugin imports at that studio's `sanity` at bundle time, and the `groq` 6.x requests of `@sanity/sdk`, `@sanity/codegen` and `sanity-plugin-media` are what leave a 6.x `groq` for it to retarget. To check, confirm `dev/test-studio-legacy/node_modules/sanity` is 6.27.0 and that `dev/test-studio-legacy/dist` bundles only 6.27.0 of the lockstep packages and a single 6.x `groq`. The install still holds prerelease copies under the shared cli, sdk, migrate, import and bridge, because sanity 6.27.0 and sanity 7 share one instance of each. Those are tooling and are not bundled.

**date-fns: v4 via the catalog, subpath imports, official `@date-fns/tz`**

All date handling matches sanity core (`sanity-io/sanity`), so plugins dedupe against the `date-fns` instance that `sanity` itself ships:

- Depend on `date-fns` via `catalog:` (v4) — never pin an older major
- Import from subpaths, e.g. `import {format} from 'date-fns/format'` — the `date-fns` barrel import is banned by lint
- For time zone work use the official `@date-fns/tz` package (`TZDate`, `tz`, `tzOffset`, via `catalog:`) together with date-fns v4's `in` context option — the community `date-fns-tz` package is banned by lint. Prefer `Intl.supportedValuesOf('timeZone')`/`Intl.DateTimeFormat` for listing time zones instead of static time zone database packages (e.g. `@vvo/tzdb`)

### Formatting

We use [oxfmt](https://oxc.rs/docs/formatter.html):

```bash
pnpm format
```

The formatter settings live in the shared `@sanity/plugin-kit/oxfmt` preset (`packages/@sanity/plugin-kit/src/oxfmt.ts`), which the root `oxfmt.config.ts` extends with workspace-specific `ignorePatterns` (for example `turbo/**/*.hbs`). Standalone plugins scaffolded with `plugin-kit init` reuse the same preset. Note that loading the TypeScript config requires Node `^20.19 || >=22.18`.

The oxfmt version, options and ignore patterns match sanity-io/ui's `.oxfmtrc.json`, so keep them in sync. The exceptions are `turbo/**/*.hbs`, which only exists here, and ui's `**/sanity.types.ts`: `pnpm typegen` formats `dev/test-studio/sanity.types.ts` on purpose, since the test studio runs typegen with `formatGeneratedCode: false`. `.vscode/settings.json` points the Oxc extension at `oxfmt.config.ts`; if `oxc.fmt.configPath` names a missing file, the editor silently formats with oxfmt's defaults instead.

Changesets are formatted like any other file, so their frontmatter uses single quotes, and Changesets formats the changesets it writes with oxfmt. Renovate's changeset action writes double quotes, so after a Renovate PR merges, the Auto format workflow opens a `chore(format): 🤖 ✨` PR that requotes it, as in sanity-io/ui.

A lefthook pre-commit hook (`lefthook.yml`, set up like sanity-io/sanity's) runs oxfmt on the staged files and re-stages them. `pnpm install` installs the hook through lefthook's own install script, which `allowBuilds` in `pnpm-workspace.yaml` permits and which skips when `CI` is set. Skip the hook once with `LEFTHOOK=0 git commit`.

- **Clones that ran husky:** they still have `core.hooksPath` set to `.husky/_`, and lefthook won't install there. Run `git config --unset core.hooksPath && pnpm install` once.
- **Hook commands:** they call `node_modules/.bin/oxfmt` directly. `pnpm <bin>` in a hook runs pnpm 12's implicit install, which flips the peer toggle described under pnpm Version.
- **Local scripts:** `pnpm --config.verify-deps-before-run=false <script>` avoids that implicit install too. Turbo tasks (`pnpm build`, the `pretest` build) run plain `pnpm run` in every package, so locally they trigger it as well, and that install is not frozen: it can still rewrite `pnpm-lock.yaml` (the `next` catalog is the `next` dist-tag, so a non-frozen install floats onto the tag's current prerelease; see `The next catalog is the next dist-tag`). When the lockfile must stay put, run the package scripts through that flag instead, or export `pnpm_config_verify_deps_before_run=false` for the shell session—pnpm 12 reads `pnpm_config_*` environment variables (not `npm_config_*`), and the variable also reaches the nested `pnpm run` invocations inside turbo tasks that the CLI flag cannot. If it already happened, `git checkout pnpm-lock.yaml && pnpm install --frozen-lockfile` puts `node_modules` back on the locked versions.

### Linting

We use [oxlint](https://oxc.rs/docs/linter.html) for all linting (type-aware, includes TypeScript type checking and [React Compiler rules](https://oxc.rs/blog/2026-08-18-react-compiler-support.html)):

```bash
pnpm lint        # Run the linter (includes type checking)
pnpm lint:fix    # Auto-fix what's possible
```

The shared rules (plugins, options, categories, rules) live in the `@sanity/plugin-kit/oxlint` config (`packages/@sanity/plugin-kit/src/oxlint.ts`), which the root `oxlint.config.ts` extends; only workspace-specific ignores and overrides belong in the root config. Standalone plugins scaffolded with `plugin-kit init` re-export the same shared config. Note that `ignorePatterns` do not propagate through `extends`, so the root config spreads the shared patterns before adding its own. Like `pnpm format`, `pnpm lint` requires Node `>=22.18` to load the TypeScript config.

The shared config's JS plugin (`packages/@sanity/plugin-kit/src/oxlint-plugin.ts`) runs from source here, through Node's native TypeScript support, so it and the modules it loads import relative modules with their `.ts` extension (`allowImportingTsExtensions` is on in the shared tsconfig). `plugin-kit/studio-v7-exports` reads only the `lib/export-changes.json` that the `sanity` the linted package resolves ships (sanity 7.0.0 and later), and reports nothing when that `sanity` has none with the `$v6` data (Studio v6, and the runtime-only file of the first v7 prereleases). Here every linted package resolves the `next` catalog's `sanity`, and plugin-kit's tests read that file, so `test/sanity-export-changes.test.ts` fails if the catalog ever resolves a `sanity` without it. That rule is experimental and off in the preset; the root config opts in to it, and turns it off only for the plugin files it flagged when it landed (`SourceClientOptions`, which has no import that works on both v6 and v7). `plugin-kit/sanity-ui-dependency`, `plugin-kit/sanity-ui-styles` and `plugin-kit/sanity-studio-plugin-keyword` are on in the preset. The last one requires every published (non-`private`) package to list `sanity-studio-plugin` in its package.json `keywords`, and `pnpm lint` reports a package that doesn't at each entrypoint in its `exports`. The generator template adds it, `copy plugin` appends it to the keywords it copies from npm, and oxfmt keeps `keywords` sorted.

### CSS modules

Plugins style their components with `*.module.css` files (`@sanity/themer` is the reference setup), built by `@tsdown/css` (Lightning CSS) through the `css` option of `@sanity/tsdown-config` into one `dist/bundle.css`, published as the conditional `./bundle.css` export. What to know when writing or reviewing one:

- **Every CSS module gets a generated, gitignored `X.module.css.d.ts` under the plugin's `generated/` directory**, written by [css-modules-kit](https://github.com/mizdra/css-modules-kit)'s codegen. `pnpm css:types` regenerates them all: it runs the `generate` script of `packages/@repo/css-modules-kit`, a private package that exists only because css-modules-kit needs the TypeScript 6 compiler API, which it gets from `@typescript/typescript6` aliased as `typescript` there — the TypeScript 7 the rest of the repo runs on does not ship that API. That script chains one `cmk --clean --project <plugin>` script per workspace with CSS modules (`generate:themer`, `generate:color-input`, …, and `generate:test-studio` for the test studio's UI v5 tool), and the typings are never committed: `pnpm install` generates them (the package's `prepare` script), `pnpm lint` and `pnpm lint:fix` regenerate them before oxlint type-checks, and each plugin's `build` regenerates its own first (`prebuild: pnpm --filter @repo/css-modules-kit run generate:themer`), so a fresh clone, the editor and CI see them without a checked-in copy. Keep a plugin's `prebuild` to its own `generate:<plugin>` script: `cmk --clean` wipes the output directory, so two plugins regenerating each other's typings while turbo builds them in parallel would race. A `.module.css` import that fails with TS2307 outside those commands just means the typings have not been generated yet — run `pnpm css:types`. The plugin's `tsconfig.json` carries the setup: the `*.module.css` files in `include`, `rootDirs: [".", "generated"]` so `./X.module.css` resolves to the typings, and `cmkOptions` (`enabled`, plus `container: true` so container names are exported the way Lightning CSS exports them — keyframes are on by default and custom properties off, matching Lightning CSS — and `namedExports: true`, so the typings export each name and have no default export). A typo like `styles.removedThumbnails` then fails `pnpm lint` with `TS2551 … Did you mean 'removedThumbnail'?` — there is no ambient `declare module '*.module.css'` to fall back on; keep it that way. oxfmt and oxlint skip the generated files, which carry css-modules-kit's own `// @ts-nocheck` and formatting.
- **Import a CSS module as `import * as styles from './X.module.css'` or with named imports, never as a default import.** Lightning CSS [tree-shakes](https://parceljs.org/languages/css/#tree-shaking) the classes a module never reads, and it can only see the reads through a namespace or named import; a default import keeps the whole stylesheet. `@tsdown/css` 0.23 does not prune individual classes yet (it drops a module's stylesheet only when the whole module goes unused), so today the rule is about keeping that door open and matching the typings rather than about bundle size. The shared oxlint config loads `@sanity/plugin-kit/oxlint-plugin`, whose `plugin-kit/no-css-module-default-import` rule reports a default import from any `*.module.css` and rewrites a lone one to the namespace import under `pnpm lint:fix`. The generated typings have no default export either (`namedExports: true`), so the default import is also a type error. Vitest's stand-in for an unprocessed CSS module in jsdom is a default export only (a Proxy that answers every property), so a namespace or named import reads `undefined` from it; the themer's `vitest.config.ts` sets `css: {include: [/\.module\.css$/]}` so Vite compiles the modules and the tests read the same named exports the build emits. Copy that setting into any plugin that adds CSS modules.
- **Lightning CSS scopes more than classes.** With `cssModules` on, `@keyframes`, `container-name`, `view-transition-class`, the classes inside `::view-transition-*(.x)` and the idents inside `:active-view-transition-type(x)` are all hashed per file, and exported alongside the classes (a container name shows up in the typings too). Keep a `@container` query in the same module as the `container-name` it queries — a shared name across two files never matches, and `@tsdown/css` sets `cssModules` itself, so `container: false` cannot be configured — and mark identifiers that must stay public with `:global()`, e.g. `:root:global(:active-view-transition-type(sanity-themer))`.
- **The scoped names hash the stylesheet's content** (`generateScopedName: '[content-hash]_[local]'` in the plugin's `tsdown.config.ts`), so a release that changes a file's styles gets new names for them. Custom properties are not scoped (`dashedIdents` is off); namespace them, e.g. `--themer-preview-bg`, and type an inline `style` that sets them through an interface extending `CSSProperties` rather than a type assertion.
- **The test studio compiles the same files with Vite**, so `dev/test-studio/sanity.cli.ts` sets `css.transformer: 'lightningcss'` with the same `cssModules.pattern`. The studio then renders exactly the names the build ships, which also makes `sanity dev` a faithful check of the hashing. Mirror both settings when one changes. `dev/test-studio-legacy/sanity.cli.ts` carries the same two settings.
- **A stylesheet that only holds global rules is a plain `.css`, not a module.** A side-effect import (`import './X.module.css'`) of a module whose classes nothing reads is treated as unused, and its rules never reach `bundle.css`; `plugins/sanity-plugin-bynder-input/src/components/BynderInput.css` is the example.
- **The build writes `package.json#sideEffects`.** `@sanity/tsdown-config` lists exactly the files that are side-effectful (CSS assets and every JS file that imports a stylesheet, such as the entry that imports `<package>/bundle.css`), or `false` when there are none, on every build. Commit what it writes instead of hand-maintaining globs like `"*.css"`. `experimental: {hoistCssImportsToEntry: true}` (set in every plugin with CSS modules, where it is a no-op for `bundle.css`, whose import the `css` option already puts in each entry) moves stylesheet imports that Rolldown left in lazy, content-hashed chunks into the entries, so only the entries are listed. Don't enable it for a third-party stylesheet that has no `node` export condition: `sanity-plugin-mux-input` (video.js skins) and `sanity-plugin-asset-source-unsplash` (`react-photo-album/rows.css`) keep theirs in the lazy chunk, because an entry that imports a raw `.css` no longer loads under plain Node ESM (`sanity-plugin-mux-input/test/nodeEsm.test.ts` catches it).

## Project Structure

```
plugins/
├── dev/storybook/        # React Storybook for plugin components (localhost:6006)
├── dev/test-studio/      # Test Sanity Studio (localhost:3333)
├── dev/test-studio-legacy/ # Copy of test-studio on the oldest `sanity` v6 that plugins support, the `legacy` catalog (localhost:3334, `pnpm dev:test-studio-legacy`)
├── packages/@repo/       # Internal shared packages
├── packages/@sanity/     # Published tooling packages (e.g. @sanity/plugin-kit)
├── plugins/              # Published plugins
│   ├── @sanity/          # @sanity/* scoped packages
│   └── sanity-plugin-*   # Community-style packages
├── turbo/generators/     # Plugin scaffolding templates
└── .changeset/           # Changeset files for releases
```

## Common Issues

### Build fails with "tsgo did not generate dts file"

Declarations are generated with tsgo (tsdown enables dts generation automatically — packages either declare types in `package.json` or inherit `declaration: true` from the shared `@sanity/tsconfig` presets — and picks the tsgo generator because the installed `typescript` is v7+), which requires exported types to be portable. A `TS2883` error printed above the failure means an inferred exported type references a module that is not publicly addressable (for example a deep `.pnpm` or dts-chunk path). Fix it by adding an explicit type annotation at the reported site so the emitted declaration can use a locally imported name (see the actor annotations in `plugins/sanity-plugin-dashboard-widget-vercel/src/machines/form.ts` for an example). Note that test files are part of the declaration program too, since the single `tsconfig.json` includes them.

When the TS2883 is reported for `tsdown.config.ts` itself and names `UserConfig` from a `.pnpm/tsdown@…` path, the fix is in `pnpm-lock.yaml`, not in the config: the plugin's own `tsdown` entry and the `tsdown` that its `@sanity/tsdown-config` snapshot links resolve to different peer variants (`tsdown@0.23.1(@tsdown/css@0.23.1)…` versus `tsdown@0.23.1(@vitejs/devtools@0.4.12)…`), so the `UserConfig` that `defineConfig` returns lives in a `tsdown` copy the plugin cannot import. `@tsdown/css` is a devDependency of `@sanity/themer` only, so pnpm has two `tsdown` instances to choose from, and a partial re-resolution (an install after merging `main`, say) can dedupe `@sanity/tsdown-config` onto one of them while leaving other importers' `tsdown` on the other. Run `pnpm dedupe` twice (through the registry proxy when the Studio `next` overrides must stay put) until every importer's `tsdown` matches the `tsdown` dependency of its `@sanity/tsdown-config` snapshot; the only intended holdout is `turbo/generators`, which does not use `@sanity/tsdown-config`.

### Lint Errors About Missing Types

Run `pnpm build` first—some packages need to be built for type information to be available.

### `tsdown.config.ts`: `Promise<UserConfig[]>` does not satisfy `Promise<UserConfig>`

`@sanity/tsdown-config` overloads `defineConfig` so `reactCompiler.reactServer: true` returns `Promise<UserConfig[]>` (dual client / `react-server` builds) and every other call returns `Promise<UserConfig>`. Annotate plugin configs with `satisfies Promise<UserConfig | UserConfig[]>` so both overloads type-check — do not use `satisfies Promise<UserConfig>` alone. The generator template already uses the union.

### "Command not found: pnpm"

Ensure you have pnpm v12+ installed, then run:

```bash
corepack enable
```

### Test Studio Won't Load

1. Check you're logged into Sanity in the browser
2. Verify you have access to the project
3. Check the browser console for specific errors

## Cursor Cloud specific instructions

### Services

| Service                          | Port | Purpose                                         |
| -------------------------------- | ---- | ----------------------------------------------- |
| Test Studio (`pnpm dev`)         | 3333 | Local Sanity Studio for manual plugin testing   |
| Storybook (`pnpm dev:storybook`) | 6006 | Plugin component stories, no Sanity auth needed |

No Docker, databases, or other local services are required. CI-style verification (`pnpm lint`, `pnpm build`, `pnpm test run`) runs entirely in-process.

### Starting the dev server

The test studio dev script uses `sanity dev --no-auto-updates`, so `pnpm dev` starts non-interactively (no version-upgrade prompt). The studio serves at `http://localhost:3333`.

### Sanity authentication

The test studio connects to Sanity Cloud (project `ppsg7ml5`, dataset `plugins` by default). For cloud agents, use the injected `STUDIO_AUTH_TOKEN` secret instead of interactive login.

**Interactive / manual browser:** navigate with the token in the URL hash (Sanity consumes it on load and removes it from the address bar):

```
http://localhost:3333/home#token=<STUDIO_AUTH_TOKEN>
```

Build the URL from the secret:

```bash
node -e "const t=process.env.STUDIO_AUTH_TOKEN; console.log('http://localhost:3333/home#token=' + encodeURIComponent(t))"
```

Open that URL in the browser to authenticate and land directly in the Home workspace (the merged "kitchen sink"). Without a token, workspaces show as "Signed out".

**Playwright e2e:** do not use the `#token=` hash. Tests seed `__studio_auth_token_<projectId>` via Playwright `storageState` (same underlying Studio auth). Requires `SANITY_E2E_SESSION_TOKEN`, `SANITY_E2E_PROJECT_ID`, and dataset env (`SANITY_E2E_DATASET` and/or `SANITY_E2E_DATASET_CHROMIUM` / `SANITY_E2E_DATASET_FIREFOX`). See [`e2e/README.md`](e2e/README.md).

### E2E smoke tests

```bash
# Browsers (once)
pnpm --filter e2e exec playwright install --with-deps chromium firefox

# Required: SANITY_E2E_SESSION_TOKEN, SANITY_E2E_PROJECT_ID, SANITY_E2E_DATASET
# (or copy e2e/.env.example → e2e/.env.local)
pnpm e2e:setup   # optional locally; CI creates ephemeral pr-*/main-* datasets
pnpm test:e2e
```

Tests run against the dedicated bare-bones `dev/e2e-studio` (workspaces `/chromium` and `/firefox`; plugins are added there together with their e2e tests) — not `dev/test-studio`. Locally Playwright uses `sanity dev`; CI creates ephemeral per-browser datasets, deploys the e2e studio to Vercel (`vercel build` + `deploy --prebuilt`), then runs Chromium and Firefox as parallel matrix jobs against the preview URL. Auth preflight calls `/users/me` before the suite runs — missing or wrong tokens fail fast (do not use `SANITY_DEPLOY_TOKEN`). CI also requires `SANITY_E2E_PROJECT_ID` and Vercel secrets (`VERCEL_E2E_REPORT_*`, shared by the studio preview and report deploys) — see [`e2e/README.md`](e2e/README.md).

### Node.js version notes

`dev/test-studio` declares `engines.node: "24"`; the monorepo otherwise targets latest LTS. Node 24 is preferred when available, and **Node >= 22.18 is required for a full `pnpm build`**: the `@repo/generators` build runs `tsdown`, which loads its `.mts` config through Node's native TypeScript support. On older Node 22.x (e.g. the `v22.14.0` that may be the VM default) that build fails with `Failed to import module "unrun"`. **`pnpm format` and `pnpm lint` also require Node >= 22.18** (oxfmt and oxlint load the TypeScript `oxfmt.config.ts` / `oxlint.config.ts` through the same mechanism). A new enough runtime is usually available via `nvm` (e.g. `export PATH="$HOME/.nvm/versions/node/v22.22.2/bin:$PATH"`). `pnpm test` works on older Node 22 too.

### Lint / build / test

Standard commands from the Quick Reference table apply. Run `pnpm build` before `pnpm lint` if type errors reference missing `dist/` output. `pretest` automatically builds all packages except `dev/*` before Vitest runs.

`pnpm knip` reports `lefthook` as an unused devDependency on these VMs because knip's lefthook plugin follows `git config core.hooksPath`, which Cursor Cloud points at its own agent hooks directory instead of `.git/hooks`. CI is unaffected. To reproduce the CI result locally, override the setting for that one process: `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.hooksPath GIT_CONFIG_VALUE_0=.git/hooks pnpm knip`. The override only helps once lefthook's hook exists in `.git/hooks`, and on a fresh VM it does not: the snapshot's `pnpm install` ran with `core.hooksPath` already pointing elsewhere, so lefthook never wrote `.git/hooks/pre-commit`. Install it there once, then restore the setting: `HOOKS=$(git config core.hooksPath); git config core.hooksPath .git/hooks && pnpm exec lefthook install --force; git config core.hooksPath "$HOOKS"`.

## Related Documentation

- [CONTRIBUTING.md](./CONTRIBUTING.md) - Human contributor guide
- [Changesets documentation](https://github.com/changesets/changesets)
- [Turborepo documentation](https://turbo.build/docs)
