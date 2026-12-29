import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const PLACEHOLDER_VALUES = new Set([
  'changeme',
  'change-me',
  'your-token-here',
  'your_token_here',
  'todo',
  'xxx',
  'replace-me',
])

const E2E_ROOT = fileURLToPath(new URL('..', import.meta.url))

/**
 * Load `e2e/.env.local` then `e2e/.env` if present.
 * Does not override variables already set in the process environment.
 */
export function loadE2eEnvFiles(): void {
  for (const file of ['.env.local', '.env']) {
    const path = resolve(E2E_ROOT, file)
    if (!existsSync(path)) continue

    // Node's loadEnvFile does not override existing process.env keys.
    process.loadEnvFile(path)
  }
}

function isInvalidSecret(value: string | undefined): boolean {
  if (value === undefined) return true
  const trimmed = value.trim()
  if (trimmed.length === 0) return true
  return PLACEHOLDER_VALUES.has(trimmed.toLowerCase())
}

export function readBoolEnv(name: string, defaultValue: boolean): boolean {
  const value = process.env[name]
  if (value === undefined) return defaultValue
  return value === 'true' || value === '1' || value === 'yes'
}

export type E2eEnv = {
  token: string
  projectId: string
  baseUrl: string
  /** Fallback / default dataset (local or shared). */
  dataset: string
  datasetChromium: string
  datasetFirefox: string
  ci: boolean
  headless: boolean
}

/**
 * Resolve and validate required e2e environment variables.
 * Throws with an actionable message listing every problem.
 */
export function resolveE2eEnv(): E2eEnv {
  const errors: string[] = []

  const writeToken = process.env.SANITY_E2E_WRITE_TOKEN
  let token: string | undefined

  if (!isInvalidSecret(writeToken)) {
    token = writeToken!.trim()
  } else {
    errors.push(
      'SANITY_E2E_WRITE_TOKEN — required Sanity API token that can create and delete datasets (not SANITY_DEPLOY_TOKEN)',
    )
  }

  const projectIdRaw = process.env.SANITY_E2E_PROJECT_ID
  if (isInvalidSecret(projectIdRaw)) {
    errors.push(
      'SANITY_E2E_PROJECT_ID — required Sanity project id (must match storage key suffix)',
    )
  }
  const projectId = projectIdRaw?.trim() ?? ''

  const baseUrlRaw = process.env.SANITY_E2E_BASE_URL ?? 'http://localhost:3333'
  const baseUrl = baseUrlRaw.replace(/\/$/, '')
  if (!URL.canParse(baseUrl)) {
    errors.push(`SANITY_E2E_BASE_URL — invalid URL: ${baseUrlRaw}`)
  }

  // Align with sanity-io/sanity: SANITY_E2E_DATASET (+ per-browser overrides).
  // SANITY_E2E_STUDIO_DATASET remains accepted as a local fallback alias.
  const defaultDataset =
    process.env.SANITY_E2E_DATASET?.trim() || process.env.SANITY_E2E_STUDIO_DATASET?.trim() || ''

  const datasetChromium = process.env.SANITY_E2E_DATASET_CHROMIUM?.trim() || defaultDataset
  const datasetFirefox = process.env.SANITY_E2E_DATASET_FIREFOX?.trim() || defaultDataset

  if (isInvalidSecret(datasetChromium) || isInvalidSecret(datasetFirefox)) {
    errors.push(
      'SANITY_E2E_DATASET_CHROMIUM / SANITY_E2E_DATASET_FIREFOX (or SANITY_E2E_DATASET) — required dataset name(s)',
    )
  }

  if (errors.length > 0 || !token) {
    throw new Error(
      [
        'Missing or invalid e2e env:',
        ...errors.map((line) => `  - ${line}`),
        'See e2e/.env.example and e2e/README.md (Required secrets / Troubleshooting auth).',
      ].join('\n'),
    )
  }

  return {
    token,
    projectId,
    baseUrl,
    dataset: defaultDataset || datasetChromium,
    datasetChromium,
    datasetFirefox,
    ci: readBoolEnv('CI', false),
    headless: readBoolEnv('HEADLESS', true),
  }
}
