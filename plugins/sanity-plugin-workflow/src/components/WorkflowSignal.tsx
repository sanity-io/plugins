import {getPublishedId} from '@sanity/client/csm'
import {useEffect} from 'react'
import {type ObjectInputProps} from 'sanity'

import {useWorkflowContext} from './WorkflowContext'

// This component is loaded at the root level of the Document Form
// It is used to signal the document ID to the WorkflowProvider
export default function WorkflowSignal(props: ObjectInputProps) {
  const documentId = props?.value?.['_id'] ? getPublishedId(props.value['_id']) : null

  const {addId, removeId} = useWorkflowContext()

  useEffect(() => {
    // On mount, add  to the query of listening documents
    if (documentId) {
      addId(documentId)
    }

    // On unmount, remove from the query of listening documents
    return () => {
      if (documentId) {
        removeId(documentId)
      }
    }
  }, [documentId, addId, removeId])

  return props.renderDefault(props)
}
