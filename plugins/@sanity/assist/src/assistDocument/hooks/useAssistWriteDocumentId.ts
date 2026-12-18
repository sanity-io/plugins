import {dequal} from 'dequal/lite'
import {useEffect, useState} from 'react'

import {getAssistVariantWriteDocumentId, getAssistWriteDocumentId} from '../../helpers/ids'

interface AssistWriteTarget {
  documentId: string
  liveEdit: boolean | undefined
  releaseId: string | undefined
  /** The selected content variant, if any. */
  variantId: string | undefined
}

/**
 * Document id Assist write endpoints must patch, for the selected release and
 * content variant.
 *
 * A variant version id is a hash, which `createVariantVersionId` computes
 * asynchronously, so the id is `undefined` until the hash for the current
 * target resolves. It is never the id of a previously selected target.
 */
export function useAssistWriteDocumentId({
  documentId,
  liveEdit,
  releaseId,
  variantId,
}: AssistWriteTarget): string | undefined {
  const [resolved, setResolved] = useState<{target: AssistWriteTarget; id: string}>()

  useEffect(() => {
    if (!variantId) {
      return undefined
    }
    const target = {documentId, liveEdit, releaseId, variantId}
    let cancelled = false
    async function resolve() {
      try {
        const id = await getAssistVariantWriteDocumentId(target)
        if (!cancelled) {
          setResolved({target, id})
        }
      } catch (error) {
        console.error('Failed to create the variant version id AI Assist writes to', error)
      }
    }
    void resolve()
    return () => {
      cancelled = true
    }
  }, [documentId, liveEdit, releaseId, variantId])

  if (!variantId) {
    return getAssistWriteDocumentId(documentId, {liveEdit, releaseId})
  }
  const isCurrent =
    resolved && dequal(resolved.target, {documentId, liveEdit, releaseId, variantId})
  return isCurrent ? resolved.id : undefined
}
