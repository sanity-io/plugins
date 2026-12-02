import {getPublishedId} from '@sanity/client/csm'
import {useCallback, useEffect, useMemo, useState} from 'react'
import {type ObjectSchemaType, usePerspective, useSchema} from 'sanity'
// Loaded eagerly until SAPP-5165 moves this behind lazy().
import {useSyncState} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
// Loaded eagerly until SAPP-5165 moves this behind lazy().
import {useDocumentPane} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

import {useAiPaneRouter} from '../../assistInspector/helpers'
import {useAiAssistanceConfig} from '../../assistLayout/AiAssistanceConfigContext'
import {getAssistWriteDocumentId} from '../../helpers/ids'
import {fieldPathParam, type InstructionTask} from '../../types'
import type {AssistDocumentContextValue} from '../AssistDocumentContext'
import {isDocAssistable} from '../RequestRunInstructionProvider'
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
  const {selectedReleaseId} = usePerspective()
  const {draft, published, version} = editState || {}

  const assistableDocumentId = getAssistWriteDocumentId(documentId, {
    liveEdit: documentSchemaType.liveEdit,
    releaseId: selectedReleaseId,
  })

  const documentIsNew = selectedReleaseId ? !version?._id : !draft?._id && !published?._id
  const documentIsAssistable = selectedReleaseId
    ? !!version
    : isDocAssistable(documentSchemaType, published, draft)
  const {isSyncing: documentIsSyncing} = useSyncState(
    getPublishedId(documentId),
    documentType,
    selectedReleaseId,
  )

  const {params} = useAiPaneRouter()
  const selectedPath = params[fieldPathParam]

  const assistDocument = useStudioAssistDocument({
    documentId: assistableDocumentId,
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

function useSyntheticTasks(assistableDocumentId: string) {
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
