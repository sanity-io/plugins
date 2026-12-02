import {getPublishedId} from '@sanity/client/csm'
import {useCallback, useEffect, useMemo, useState} from 'react'
import {type ObjectSchemaType, usePerspective, useSchema} from 'sanity'
// Loaded eagerly until SAPP-5165 moves this behind lazy().
import {useSyncState} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
// Loaded eagerly until SAPP-5165 moves this behind lazy().
import {useDocumentPane} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

import {useAiPaneRouter} from '../../assistInspector/helpers'
import {useAiAssistanceConfig} from '../../assistLayout/AiAssistanceConfigContext'
import {getAssistWriteScopeId} from '../../helpers/ids'
import {fieldPathParam, type InstructionTask} from '../../types'
import type {AssistDocumentContextValue} from '../AssistDocumentContext'
import {isDocAssistable} from '../RequestRunInstructionProvider'
import {useAssistWriteDocumentId} from './useAssistWriteDocumentId'
import {useStudioAssistDocument} from './useStudioAssistDocument'

export function useAssistDocumentContextValue(documentId: string, documentType: string) {
  const schema = useSchema()

  const {getFieldRefs, getFieldRefsByTypePath} = useAiAssistanceConfig()
  const documentSchemaType = useMemo(() => {
    // oxlint-disable-next-line no-unsafe-type-assertion
    const schemaType = schema.get(documentType) as ObjectSchemaType | undefined
    if (!schemaType) {
      throw new Error(`Schema type "${documentType}" not found`)
    }
    return schemaType
  }, [documentType, schema])

  const {fieldRefs, fieldRefsByTypePath} = useMemo(() => {
    return {
      fieldRefs: getFieldRefs(documentType),
      fieldRefsByTypePath: getFieldRefsByTypePath(documentType),
    }
  }, [getFieldRefs, getFieldRefsByTypePath, documentType])

  const {
    openInspector,
    closeInspector,
    inspector,
    onChange: documentOnChange,
    editState,
  } = useDocumentPane()
  // `selectedVariantNames` is missing on Studios without content variants
  const {
    selectedReleaseId,
    selectedVariantNames,
  }: {selectedReleaseId: string | undefined; selectedVariantNames?: readonly string[]} =
    usePerspective()
  // Studio only edits the first selected variant
  const variantId = selectedVariantNames?.[0]
  const {draft, published, version} = editState || {}

  const assistableDocumentId = useAssistWriteDocumentId({
    documentId,
    liveEdit: documentSchemaType.liveEdit,
    releaseId: selectedReleaseId,
    variantId,
  })

  const documentIsNew =
    selectedReleaseId || variantId ? !version?._id : !draft?._id && !published?._id
  const documentIsAssistable = isDocAssistable(assistableDocumentId, editState)
  const {isSyncing: documentIsSyncing} = useSyncState(
    getPublishedId(documentId),
    documentType,
    getAssistWriteScopeId(assistableDocumentId),
  )

  const {params} = useAiPaneRouter()
  const selectedPath = params[fieldPathParam]

  const assistDocument = useStudioAssistDocument({
    documentId: assistableDocumentId ?? documentId,
    schemaType: documentSchemaType,
  })
  const {syntheticTasks, addSyntheticTask, removeSyntheticTask} =
    useSyntheticTasks(assistableDocumentId)

  const value: AssistDocumentContextValue = useMemo(() => {
    const base = {
      assistableDocumentId,
      documentSchemaType,
      documentIsNew,
      documentIsAssistable,
      documentIsSyncing,
      openInspector,
      closeInspector,
      inspector,
      documentOnChange,
      selectedPath,
      syntheticTasks,
      addSyntheticTask,
      removeSyntheticTask,
      fieldRefs,
      fieldRefsByTypePath,
    }
    if (!assistDocument) {
      return {...base, loading: true, assistDocument: undefined}
    }
    return {
      ...base,
      loading: false,
      assistDocument: assistDocument,
    }
  }, [
    assistDocument,
    documentIsAssistable,
    documentIsSyncing,
    assistableDocumentId,
    documentSchemaType,
    documentIsNew,
    openInspector,
    closeInspector,
    inspector,
    documentOnChange,
    selectedPath,
    syntheticTasks,
    addSyntheticTask,
    removeSyntheticTask,
    fieldRefs,
    fieldRefsByTypePath,
  ])

  return value
}

function useSyntheticTasks(assistableDocumentId: string | undefined) {
  const [syntheticTasks, setSyntheticTasks] = useState<InstructionTask[]>(() => [])
  const addSyntheticTask = useCallback((task: InstructionTask) => {
    setSyntheticTasks((current) => [...current, task])
  }, [])
  const removeSyntheticTask = useCallback((task: InstructionTask) => {
    setSyntheticTasks((current) => current.filter((t) => task._key !== t._key))
  }, [])

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setSyntheticTasks([])
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [assistableDocumentId])

  return {
    syntheticTasks,
    addSyntheticTask,
    removeSyntheticTask,
  }
}
