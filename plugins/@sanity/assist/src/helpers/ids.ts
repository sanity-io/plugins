import {
  getDraftId,
  getPublishedId,
  getVersionFromId,
  getVersionId,
  isVersionId,
} from '@sanity/client/csm'
import {createVariantVersionId, DocumentId} from '@sanity/id-utils'

import {assistDocumentIdPrefix, assistDocumentStatusIdPrefix} from '../types'

const illegalIdChars = /[^a-zA-Z0-9._-]/g

export function assistDocumentId(documentType: string) {
  return `${assistDocumentIdPrefix}${documentType}`.replace(illegalIdChars, '_')
}

export function assistTasksStatusId(documentId: string) {
  if (isVersionId(documentId)) {
    // Creates an id: sanity.assist.status.<versionName>.<documentId>
    return `${assistDocumentStatusIdPrefix}${getVersionFromId(documentId)}.${getPublishedId(documentId)}`
  }

  // Creates an id: sanity.assist.status<documentId>
  return `${assistDocumentStatusIdPrefix}${getPublishedId(documentId)}`
}

/**
 * Document id Assist write endpoints must patch.
 *
 * `documentId` may carry any prefix; only its published id is used. The target
 * is picked in this order:
 *
 * 1. `options.releaseId` (the selected perspective) wins and yields that
 *    release's version id, even if `documentId` is already a version id.
 * 2. Without a `releaseId`, a version id is kept as is.
 * 3. Live-edit types write published.
 * 4. Everything else writes `drafts.*`, even when Studio field-action props
 *    still carry the published id (virtual draft after publish).
 */
export function getAssistWriteDocumentId(
  documentId: string,
  options: {liveEdit?: boolean; releaseId?: string} = {},
): string {
  if (options.releaseId) {
    return getVersionId(documentId, options.releaseId)
  }
  if (isVersionId(documentId)) {
    return documentId
  }
  if (options.liveEdit) {
    return getPublishedId(documentId)
  }
  return getDraftId(documentId)
}

/**
 * Variant version id (`versions.<scopeId>.<publishedId>`) Assist write
 * endpoints must patch while a content variant is selected.
 *
 * The bundle follows {@link getAssistWriteDocumentId}: the selected release,
 * else published for live-edit types and drafts for everything else.
 */
export function getAssistVariantWriteDocumentId({
  documentId,
  variantId,
  liveEdit,
  releaseId,
}: {
  documentId: string
  variantId: string
  liveEdit?: boolean
  releaseId?: string
}): Promise<string> {
  return createVariantVersionId({
    documentId: DocumentId(documentId),
    variantIds: [variantId],
    bundleId: releaseId ?? (liveEdit ? undefined : 'drafts'),
  })
}

/**
 * The bundle segment of a version id (release name or variant scope id), as
 * passed to version-aware Studio hooks like `useSyncState`.
 */
export function getAssistWriteScopeId(documentId: string | undefined): string | undefined {
  return documentId && isVersionId(documentId) ? getVersionFromId(documentId) : undefined
}
