import type {FieldDefinition} from 'sanity'

export type ConfidenceRegion = 'eu' | 'us'

export type ConfidenceFieldLevelConfig = {
  fields: (string | FieldDefinition)[]
  /** The region of your Confidence account. */
  region: ConfidenceRegion
  /** Only list flags enabled for this Confidence client, e.g. `web` or `clients/web`. */
  confidenceClient?: string
  /** Only list flags whose labels include all of these key/value pairs, e.g. `{team: 'marketing'}`. */
  labels?: Record<string, string>
}

export type ConfidenceCredentials = {
  clientId: string
  clientSecret: string
}

export type ConfidenceContextProps = {
  setSecret: (secret: ConfidenceCredentials | undefined) => void
  secret: ConfidenceCredentials | undefined
}

export type ConfidenceVariant = {
  name: string
  description?: string
  labels?: Record<string, string>
}

export type ConfidenceFlag = {
  name: string
  displayName?: string
  description?: string
  state?: 'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED'
  variants?: ConfidenceVariant[]
  clients?: string[]
  labels?: Record<string, string>
}

export type ConfidenceListFlagsResponse = {
  flags?: ConfidenceFlag[]
  nextPageToken?: string
}

export type ConfidenceAccessToken = {
  accessToken: string
  expiresIn: string | number
}
