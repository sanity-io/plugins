// Adapted from:
// https://github.com/sanity-io/sanity/blob/next/packages/sanity/src/desk/components/paneItem/PaneItemPreview.tsx
import { Inline } from '@sanity/ui'
import { isNumber, isString } from 'lodash'
import React, { isValidElement, useMemo } from 'react'
import { useObservable } from 'react-rx'
import type {
  DocumentPresence,
  DocumentPreviewStore,
  GeneralPreviewLayoutKey,
  SanityDocument,
  SchemaType,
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

export interface PaneItemPreviewProps {
  documentPreviewStore: DocumentPreviewStore
  icon: React.ComponentType | false
  layout: GeneralPreviewLayoutKey
  presence?: DocumentPresence[]
  schemaType: SchemaType
  value: SanityDocument
}

const INITIAL_PREVIEW_STATE = {
  snapshot: null,
  isLoading: true,
  original: null,
}

export function PaneItemPreview(props: PaneItemPreviewProps) {
  const { icon, layout, presence, schemaType, value } = props
  const title =
    (isRecord(value.title) && isValidElement(value.title)) ||
    isString(value.title) ||
    isNumber(value.title)
      ? (value.title as string | number | React.ReactElement)
      : null

  const previewObservable = useMemo(
    () =>
      getPreviewStateObservable(
        props.documentPreviewStore,
        schemaType,
        value._id,
      ),
    [props.documentPreviewStore, schemaType, value._id],
  )
  const { snapshot, original, isLoading } = useObservable(
    previewObservable,
    INITIAL_PREVIEW_STATE,
  )

  const status = isLoading ? null : (
    <Inline space={4}>
      {presence && presence.length > 0 && (
        <DocumentPreviewPresence presence={presence} />
      )}
      <PublishedStatus document={original} />
      <DraftStatus document={snapshot} />
    </Inline>
  )

  return (
    <SanityDefaultPreview
      {...(getPreviewValueWithFallback({
        snapshot,
        original,
        fallback: { title },
      }) as any)}
      isPlaceholder={isLoading}
      icon={icon}
      layout={layout}
      status={status}
    />
  )
}
