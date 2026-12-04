// Adapted from:
// https://github.com/sanity-io/sanity/blob/next/packages/sanity/src/desk/components/paneItem/PaneItemPreview.tsx
import { PreviewValue } from '@sanity/types'
import { Inline } from '@sanity/ui'
import React, { isValidElement, useMemo } from 'react'
import { useObservable } from 'react-rx'
import { isNumber, isString } from 'lodash'
import type { SanityDocument, SchemaType } from 'sanity'
import {
  DocumentPresence,
  DocumentPreviewStore,
  GeneralPreviewLayoutKey,
} from 'sanity'
import { isRecord } from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'
import {
  DocumentPreviewPresence,
  SanityDefaultPreview,
  getPreviewStateObservable,
  getPreviewValueWithFallback,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import { DraftStatus } from './DraftStatus'
import { PublishedStatus } from './PublishedStatus'
import { Observable } from 'rxjs'

export interface PaneItemPreviewState {
  isLoading?: boolean
  draft?: PreviewValue | Partial<SanityDocument> | null
  published?: PreviewValue | Partial<SanityDocument> | null
}

export interface PaneItemPreviewProps {
  documentPreviewStore: DocumentPreviewStore
  icon: React.ComponentType | false
  layout: GeneralPreviewLayoutKey
  presence?: DocumentPresence[]
  schemaType: SchemaType
  value: SanityDocument
}

export function PaneItemPreview(props: PaneItemPreviewProps) {
  const { icon, layout, presence, schemaType, value } = props

  // NOTE: this emits sync so can never be null
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const previewObservable = useMemo<Observable<PaneItemPreviewState>>(
    () =>
      getPreviewStateObservable(
        props.documentPreviewStore,
        schemaType,
        value._id,
      ),
    [props.documentPreviewStore, schemaType, value._id],
  )!
  const { draft, published, isLoading } = useObservable(previewObservable, {
    isLoading: true,
  }) as PaneItemPreviewState

  const status = isLoading ? null : (
    <Inline space={4}>
      {presence && presence.length > 0 && (
        <DocumentPreviewPresence presence={presence} />
      )}
      <PublishedStatus document={published} />
      <DraftStatus document={draft} />
    </Inline>
  )

  return (
    <SanityDefaultPreview
      {...(getPreviewValueWithFallback({
        snapshot: value,
        original: draft ?? undefined,
        fallback: published ?? undefined,
      }) as any)}
      isPlaceholder={isLoading}
      icon={icon}
      layout={layout}
      status={status}
    />
  )
}
