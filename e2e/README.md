# E2E Testing (Smoke)

Playwright smoke tests for the dedicated [e2e studio](../dev/e2e-studio). Auth follows the same pattern as [`sanity-io/sanity`](https://github.com/sanity-io/sanity): bots never click “Sign in”; Playwright seeds Studio’s `__studio_auth_token_<projectId>` localStorage via `storageState`.

## The e2e studio

`dev/e2e-studio` is a **bare-bones studio used only for e2e testing** — separate from `dev/test-studio` (normal development work). It has two workspaces, `/chromium` and `/firefox`, each pointed at that browser’s ephemeral dataset. Plugins (and their schema types) are added one by one together with the e2e tests that cover them. Currently wired: `@sanity/document-internationalization` (`lesson` schema), `@sanity/hierarchical-document-list` (`hierarchyBook` schema + a **Hierarchy** structure item for the `hierarchy-e2e-tree` document), `sanity-plugin-internationalized-array` (`i18nPost` schema), `sanity-plugin-media` (Media tool + `mediaProduct` schema with `mediaField`), plus a shared `smokeTestDocument` type for the smoke suite.

## Test layout

Each plugin gets **its own folder** under `tests/` (and, when it needs seeding/navigation helpers, a matching folder under `helpers/`) to keep suites clean and tidy as more plugins are wired in:

```
e2e/
├── tests/
│   ├── smoke.spec.ts                          # studio-wide smoke (auth precheck)
│   ├── document-internationalization/         # one folder per plugin
│   │   └── document-internationalization.spec.ts
│   ├── hierarchical-document-list/
│   │   └── hierarchical-document-list.spec.ts
│   ├── internationalized-array/
│   │   └── internationalized-array.spec.ts
│   └── media/
│       └── media.spec.ts
└── helpers/
    ├── env.ts, e2eClient.ts, …                # shared infrastructure
    ├── document-internationalization/         # plugin-specific helpers
    │   └── documentInternationalization.ts
    ├── hierarchical-document-list/
    │   └── hierarchicalDocumentList.ts
    ├── internationalized-array/
    │   └── internationalizedArray.ts
    └── media/
        └── media.ts
```

When adding e2e coverage for a new plugin, create `tests/<plugin-name>/` for its specs and `helpers/<plugin-name>/` for its helpers instead of adding loose files at the top level. Top-level files are reserved for studio-wide suites (e.g. `smoke.spec.ts`) and shared infrastructure (`env.ts`, `e2eClient.ts`, `assertStudioAuth.ts`).

## Required secrets / vars

E2E runs against the Sanity sandbox org project **plugins-e2e-testing** (`a1psl692`).

| Variable / secret              | Purpose                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------- |
| `SANITY_E2E_WRITE_TOKEN`       | Project API token (secret; must be able to create and delete datasets)          |
| `SANITY_E2E_PROJECT_ID`        | Project id — must match the storage key suffix (variable: `a1psl692`)           |
| `SANITY_E2E_DATASET`           | Default/fallback dataset (local). CI uses ephemeral per-browser names           |
| `SANITY_E2E_DATASET_CHROMIUM`  | Chromium workspace dataset (set automatically in CI)                            |
| `SANITY_E2E_DATASET_FIREFOX`   | Firefox workspace dataset (set automatically in CI)                             |
| `SANITY_E2E_BASE_URL`          | Studio origin (default `http://localhost:3333`; CI uses the Vercel preview URL) |
| `VERCEL_E2E_REPORT_TOKEN`      | Vercel token used for the studio preview + HTML report deploys (secret)         |
| `VERCEL_E2E_REPORT_ORG_ID`     | Vercel team/org id for that project (secret)                                    |
| `VERCEL_E2E_REPORT_PROJECT_ID` | Vercel project id used for both studio preview and report deploys (secret)      |

`SANITY_E2E_STUDIO_DATASET` is still accepted as an alias for `SANITY_E2E_DATASET`.

In CI:

- Secrets: `SANITY_E2E_WRITE_TOKEN`, `VERCEL_E2E_REPORT_*` (shared by the studio preview and report deploys)
- Variable: `SANITY_E2E_PROJECT_ID` (`a1psl692`)
- Ephemeral datasets are created per run (see below)

Copy [`e2e/.env.example`](./.env.example) to `e2e/.env.local` and fill in values, or export the vars in your shell.

Create a project API token in [manage.sanity.io](https://www.sanity.io/manage) for **plugins-e2e-testing** (`a1psl692`). The token needs permission to create/delete datasets. For local runs you can also use your own token from `sanity login` and `sanity debug --secrets`, but don't use that one in CI: it is a login session and expires.

**Do not use `SANITY_DEPLOY_TOKEN`.** That secret is for `sanity deploy` only and will fail auth preflight / studio login.

Ensure project `a1psl692` allows CORS origin `http://localhost:3333` (API → CORS origins in manage).

## Ephemeral datasets

Same naming and lifecycle as [`sanity-io/sanity`](https://github.com/sanity-io/sanity):

| Context        | Chromium                        | Firefox                        |
| -------------- | ------------------------------- | ------------------------------ |
| Pull request   | `pr-{number}-chromium-{run_id}` | `pr-{number}-firefox-{run_id}` |
| Push to `main` | `main-chromium-{run_id}`        | `main-firefox-{run_id}`        |

CI creates both datasets in a `setup` job while a parallel `deploy-preview` job builds the studio (`vercel build` with both dataset env vars baked in) and deploys it to Vercel. Chromium and Firefox then run as a **matrix** (parallel jobs) against the deployed preview URL — `playwright test --project <browser>` with that browser’s dataset (`SANITY_E2E_DATASET`). No local dev server runs in CI. Blob reports are merged afterward for the PR comment / Vercel HTML report.

The e2e studio exposes `/chromium` and `/firefox` workspaces pointed at those datasets (the dataset name is shown as the workspace subtitle in the navbar). Playwright projects use `baseURL` `/chromium` and `/firefox`.

Datasets are **not** deleted at the end of each run. A scheduled workflow (`.github/workflows/e2e-periodic-cleanup.yml`, every 6 hours) runs `pnpm e2e:cleanup`:

- Deletes `pr-*` datasets whose PR is closed
- Deletes `main-chromium-*` / `main-firefox-*` datasets older than 24 hours

Locally:

```bash
SANITY_E2E_DATASET=my-local-e2e pnpm e2e:setup
SANITY_E2E_DATASET_CHROMIUM=my-local-e2e \
SANITY_E2E_DATASET_FIREFOX=my-local-e2e \
pnpm test:e2e
```

## Vercel studio preview

CI deploys the studio under test to Vercel per run (same as [`sanity-io/sanity`](https://github.com/sanity-io/sanity)): `vercel pull` → `vercel build` (ephemeral dataset env vars baked in) → `vercel deploy --prebuilt`. Pushes to `main` deploy with `--prod`. Playwright targets the deployment URL via `SANITY_E2E_BASE_URL`; `playwright.config.ts` skips the local `webServer` for remote URLs.

The studio preview reuses the same Vercel project and secrets as report hosting (`VERCEL_E2E_REPORT_*`). Report deploys are `--prebuilt` static output, so they are unaffected by the project’s build settings.

`vercel build` runs with the repo's pinned `vercel` CLI, which must be **`vercel@58.9.5` or newer**. Older releases bundle an `@vercel/build-utils` that parses `pnpm-lock.yaml` as a single YAML document; pnpm 12 writes it as two (a leading env document holding `packageManagerDependencies`), so package-manager detection fails, silently falls back to npm, and `npm install` dies on `Unsupported URL Type "workspace:"`. If that error reappears, check the CLI version first.

From `58.7.0` on, `vercel` and some of its `@vercel/*` dependencies are published without the npm provenance attestations earlier releases had, so `trustPolicy: no-downgrade` rejects those versions unless they are listed in `trustPolicyExclude` in `pnpm-workspace.yaml`. Each CLI bump therefore needs the exact versions that `pnpm install` reports as `ERR_PNPM_TRUST_DOWNGRADE` added there, one at a time (`trustPolicyExcludePrune` drops the old ones). Don't add `@vercel/*` versions that pnpm doesn't report.

### One-time setup

1. **Set the Root Directory** of the Vercel project to `dev/e2e-studio` (Project Settings → General) and enable “Include source files outside of the Root Directory”. Build command and output dir come from `dev/e2e-studio/vercel.json`.
2. **Disable Deployment Protection** on the project so Playwright (and reviewers) can open preview URLs without Vercel auth.
3. **Allow CORS** for the preview URLs on the Sanity project `a1psl692`: add `https://*.vercel.app` (or a narrower pattern for the project’s deployment domain) in manage → API → CORS origins.

## Vercel report hosting

CI deploys the Playwright HTML report to the **same Vercel project** as the studio preview (report deploys are `--prebuilt` static output, so the studio build settings don't affect them). PR comments link counts into the hosted report (`[🟢 N passed](…#?q=s%3Apassed)`, etc.).

### Agent-friendly failure report

The HTML report is a JS single-page app — useful for humans, but an AI agent fetching the URL only gets an empty shell. So the report deployment also hosts **`<report-url>/agent-report.md`**: a plain-markdown digest generated by [`reporters/summary.ts`](./reporters/summary.ts) during `merge-reports`, containing per failed/flaky test:

- the full error message, stack, and failing code snippet (ANSI-stripped)
- Playwright's `error-context.md` attachment — an ARIA/YAML snapshot of the page at the moment of failure, designed for AI consumption
- the exact command (env vars included) to re-run the failed specs locally

When tests fail, the PR comment includes a **Share with an AI agent** blockquote pointing at that URL — paste it into an agent chat to hand over everything needed to debug the run in a single request. The same digest is appended to the workflow run's job summary, and shipped in the `playwright-report-<run_id>` GitHub artifact.

### One-time setup

1. **Create a Vercel project** shared by the studio preview and report deploys (suggested name: `plugins-e2e-test-studio`), configured as described under _Vercel studio preview_.
2. **Create a Vercel token** with deploy access: [vercel.com/account/tokens](https://vercel.com/account/tokens).
3. **Find org + project ids** (Vercel dashboard → project → Settings → General).
4. **Add GitHub Actions secrets**: `VERCEL_E2E_REPORT_TOKEN`, `VERCEL_E2E_REPORT_ORG_ID`, `VERCEL_E2E_REPORT_PROJECT_ID`.
5. Re-run the **E2E** workflow.

Deployment Protection must stay disabled on the project (see _Vercel studio preview_) so report links open without login.

## Running tests

From the repo root:

```bash
# Install browsers once
pnpm --filter e2e exec playwright install --with-deps chromium firefox

# Run smoke suite (starts the e2e studio via webServer if needed)
pnpm test:e2e
```

Helpers:

| Script             | Purpose                                                 |
| ------------------ | ------------------------------------------------------- |
| `pnpm e2e:setup`   | Create a dataset (`SANITY_E2E_DATASET`) if missing      |
| `pnpm e2e:cleanup` | Delete closed-PR / stale main datasets                  |
| `pnpm e2e:dev`     | Start the e2e studio with `sanity dev`                  |
| `pnpm e2e:build`   | Build the e2e studio                                    |
| `pnpm e2e:start`   | Preview the built studio (`sanity preview --port 3333`) |
| `pnpm test:e2e`    | Run Playwright                                          |

Locally, Playwright starts `pnpm --filter e2e-studio dev` unless a server is already on port 3333 (set `SANITY_E2E_BASE_URL` to a deployed studio to skip the local server). In CI, tests run against the per-run Vercel preview deployment.

On pull requests, CI posts an **E2E Tests** status comment with pass/fail/flaky/skipped counts, a hosted HTML report URL, dataset names, and a link to the workflow run. On failure it also links the agent-friendly `agent-report.md` (see _Agent-friendly failure report_).

## Troubleshooting auth

1. **Missing secret/vars** — Config and CI fail fast if required env/secrets are unset. See the error pointing at this README.
2. **Deploy token used by mistake** — Auth preflight calls `GET /users/me`. A 401/403 usually means the wrong token kind; use a project API token, not `SANITY_DEPLOY_TOKEN`.
3. **Project id mismatch** — Storage key is `__studio_auth_token_${SANITY_E2E_PROJECT_ID}`. If the studio uses a different project id, auth will look signed out.
4. **CORS** — Local origin must be allowed on the Sanity project.
5. **Login screen still visible** — Token invalid or storageState origin ≠ `SANITY_E2E_BASE_URL`.
6. **"Workspace not found"** — Playwright project `baseURL` must end with a trailing slash (`…/chromium/`). Without it, relative navigations replace the workspace segment. Also avoid host-absolute paths like `/intent/edit/…` (they drop the workspace `basePath`).
7. **Report deploy failed** — Confirm the three `VERCEL_E2E_REPORT_*` secrets match the Vercel project.
8. **Dataset create failed** — Token needs dataset create permission on `a1psl692`.
