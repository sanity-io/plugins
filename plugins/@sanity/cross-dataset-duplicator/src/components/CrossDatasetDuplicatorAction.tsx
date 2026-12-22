import type {CrossDatasetDuplicatorActionProps} from '../types'
import CrossDatasetDuplicator from './CrossDatasetDuplicator'
import {DeprecationNotice} from './DeprecationNotice'

/**
 * Component to perform a migration from the Cross Dataset Duplicator plugin
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export function CrossDatasetDuplicatorAction(props: CrossDatasetDuplicatorActionProps) {
  const {docs, onDuplicated} = props

  return (
    <>
      <DeprecationNotice />
      <CrossDatasetDuplicator mode="action" docs={docs} onDuplicated={onDuplicated} />
    </>
  )
}
