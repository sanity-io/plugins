import type {SanityDocument} from 'sanity'

type PreDefinedQuery = {
  label: string
  query: string
}

/**
 * A single allowed migration target.
 * If `projectId` is omitted, the target is only allowed within the source project.
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export type MigrationTarget = {
  projectId?: string
  dataset: string
}

/**
 * Restricts which Datasets (and Projects) a given source Dataset may migrate to.
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export type MigrationFilter = {
  sourceDataset: string
  targets: MigrationTarget[]
}

/**
 * Plugin configuration
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export interface PluginConfig {
  apiVersion?: string
  tool?: boolean
  types?: string[]
  filter?: string
  follow?: ('inbound' | 'outbound')[]
  queries?: PreDefinedQuery[]
  migrationFilters?: MigrationFilter[]
}

/**
 * Cross Dataset Duplicator document action props
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export type CrossDatasetDuplicatorActionProps = {
  docs: SanityDocument[]
  onDuplicated?: () => Promise<void>
}
