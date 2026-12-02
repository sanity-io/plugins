import {isReference} from 'sanity'
import {useDocumentValues} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import type {Reference, VideoAssetDocument} from '../util/types'

const path = [
  'assetId',
  'data',
  'playbackId',
  'status',
  'thumbTime',
  'filename',
  // Read by the Robots panel and to resume unfinished Robots work.
  'robotsJobs',
  'robotsDirectiveRuns',
  'robotsPendingCreates',
  'robotsOutputs',
]
export const useAssetDocumentValues = (asset: Reference | null | undefined) =>
  useDocumentValues<VideoAssetDocument | null | undefined>(
    isReference(asset) ? asset._ref : '',
    path,
  )
