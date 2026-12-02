import {ImageIcon} from '@sanity/icons/Image'
import {Box, Spinner} from '@sanity/ui'
import {useContext, useMemo} from 'react'
import type {DocumentFieldAction, DocumentFieldActionGroup, DocumentFieldActionItem} from 'sanity'
// Loaded eagerly until SAPP-5165 moves this behind lazy().
import {useDocumentPane} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

import {useAssistDocumentContext} from '../assistDocument/AssistDocumentContext'
import {useDraftDelayedTask} from '../assistDocument/useDraftDelayedTask'
import {aiInspectorId} from '../assistInspector/constants'
import {useAiAssistanceConfig} from '../assistLayout/AiAssistanceConfigContext'
import {ImageContext} from '../components/ImageContext'
import {usePathKey} from '../helpers/misc'
import {fieldPathParam, instructionParam} from '../types'
import {canUseAssist, useApiClient, useGenerateCaption} from '../useApiClient'

function node(node: DocumentFieldActionItem | DocumentFieldActionGroup) {
  return node
}

export const generateCaptionsActions: DocumentFieldAction = {
  name: 'sanity-assist-generate-captions',
  useAction(props) {
    const pathKey = usePathKey(props.path)
    const {openInspector} = useDocumentPane()

    const {config, status} = useAiAssistanceConfig()
    const apiClient = useApiClient(config?.__customApiClient)
    const {generateCaption, loading} = useGenerateCaption(apiClient)
    const imageContext = useContext(ImageContext)
    const {assistableDocumentId, documentOnChange, documentIsAssistable, documentIsSyncing} =
      useAssistDocumentContext()
    const generateCaptionWhenDraftReady = useDraftDelayedTask({
      documentOnChange,
      isDocAssistable: documentIsAssistable,
      isSyncing: documentIsSyncing,
      writeTargetId: assistableDocumentId,
      task: generateCaption,
    })

    const isActive = !!imageContext && pathKey === imageContext?.imageDescriptionPath

    return useMemo(() => {
      if (!isActive || !imageContext) {
        // works but not supported by types
        // oxlint-disable-next-line no-unsafe-type-assertion
        return undefined as unknown as DocumentFieldActionItem
      }
      return node({
        type: 'action',
        icon: loading
          ? () => (
              <Box style={{height: 17}}>
                <Spinner style={{transform: 'translateY(6px)'}} />
              </Box>
            )
          : ImageIcon,
        title: 'Generate image description',
        onAction: () => {
          if (loading || !assistableDocumentId) {
            return
          }
          if (!canUseAssist(status)) {
            openInspector(aiInspectorId, {
              [fieldPathParam]: pathKey,
              // oxlint-disable-next-line no-unsafe-type-assertion
              [instructionParam]: undefined as any,
            })
            return
          }
          generateCaptionWhenDraftReady({path: pathKey, documentId: assistableDocumentId})
        },
        renderAsButton: true,
        disabled: loading || !assistableDocumentId,
        hidden: !imageContext.assetRef,
      })
    }, [
      isActive,
      imageContext,
      generateCaptionWhenDraftReady,
      pathKey,
      assistableDocumentId,
      loading,
      status,
      openInspector,
    ])
  },
}
