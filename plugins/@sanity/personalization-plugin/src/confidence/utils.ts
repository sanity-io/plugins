import type {SanityClient} from 'sanity'

import type {ExperimentType} from '../types'
import type {
  ConfidenceAccessToken,
  ConfidenceCredentials,
  ConfidenceFieldLevelConfig,
  ConfidenceFlag,
  ConfidenceListFlagsResponse,
  ConfidenceRegion,
} from './types'

const TOKEN_URL = 'https://iam.confidence.dev/v1/oauth/token'
// The Confidence API rejects page sizes above 100
const PAGE_SIZE = 100
// Refresh the token a minute before it expires
const TOKEN_EXPIRY_MARGIN_MS = 60_000

type FetchFn = typeof fetch

const tokenCache = new Map<string, {accessToken: string; expiresAt: number}>()

export const shortName = (resourceName: string): string =>
  resourceName.slice(resourceName.lastIndexOf('/') + 1)

const qualifiedClientName = (client: string): string =>
  client.startsWith('clients/') ? client : `clients/${client}`

export const getAccessToken = async (
  {clientId, clientSecret}: ConfidenceCredentials,
  fetchFn: FetchFn = fetch,
  now: number = Date.now(),
): Promise<string> => {
  const cached = tokenCache.get(clientId)
  if (cached && cached.expiresAt > now) return cached.accessToken

  const response = await fetchFn(TOKEN_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({grantType: 'client_credentials', clientId, clientSecret}),
  })
  if (!response.ok) {
    throw new Error(`Confidence token request failed with status ${response.status}`)
  }
  const {accessToken, expiresIn} = (await response.json()) as ConfidenceAccessToken
  tokenCache.set(clientId, {
    accessToken,
    expiresAt: now + Number(expiresIn) * 1000 - TOKEN_EXPIRY_MARGIN_MS,
  })
  return accessToken
}

export const listFlags = async (
  {accessToken, region}: {accessToken: string; region: ConfidenceRegion},
  fetchFn: FetchFn = fetch,
): Promise<ConfidenceFlag[]> => {
  const flags: ConfidenceFlag[] = []
  let pageToken = ''
  do {
    const url = new URL(`https://flags.${region}.confidence.dev/v1/flags`)
    url.searchParams.set('pageSize', PAGE_SIZE.toString())
    if (pageToken) url.searchParams.set('pageToken', pageToken)

    const response = await fetchFn(url, {headers: {Authorization: `Bearer ${accessToken}`}})
    if (!response.ok) {
      throw new Error(`Confidence flag list request failed with status ${response.status}`)
    }
    const page = (await response.json()) as ConfidenceListFlagsResponse
    flags.push(...(page.flags ?? []))
    pageToken = page.nextPageToken ?? ''
  } while (pageToken)
  return flags
}

export const toExperiments = (
  flags: ConfidenceFlag[],
  {confidenceClient, labels}: Pick<ConfidenceFieldLevelConfig, 'confidenceClient' | 'labels'>,
): ExperimentType[] => {
  const clientName = confidenceClient ? qualifiedClientName(confidenceClient) : undefined
  return flags
    .filter((flag) => flag.state !== 'ARCHIVED')
    .filter((flag) => !clientName || (flag.clients ?? []).includes(clientName))
    .filter(
      (flag) =>
        !labels || Object.entries(labels).every(([key, value]) => flag.labels?.[key] === value),
    )
    .filter((flag) => (flag.variants ?? []).length > 0)
    .map((flag) => {
      const id = shortName(flag.name)
      return {
        id,
        label: flag.displayName || id,
        variants: (flag.variants ?? []).map((variant) => {
          const variantId = shortName(variant.name)
          return {id: variantId, label: variantId}
        }),
      }
    })
}

export const getExperiments = async ({
  client,
  region,
  confidenceClient,
  labels,
}: Omit<ConfidenceFieldLevelConfig, 'fields'> & {client: SanityClient}): Promise<
  ExperimentType[]
> => {
  const query = `*[_id == 'secrets.confidence'][0].secrets`
  // secrets are stored in the content lake using @sanity/studio-secrets
  const secrets = await client.fetch<Partial<ConfidenceCredentials> | null>(query)
  if (!secrets?.clientId || !secrets.clientSecret) return []

  try {
    const accessToken = await getAccessToken({
      clientId: secrets.clientId,
      clientSecret: secrets.clientSecret,
    })
    const flags = await listFlags({accessToken, region})
    return toExperiments(flags, {confidenceClient, labels})
  } catch (error) {
    console.error('Could not load flags from Confidence', error)
    return []
  }
}
