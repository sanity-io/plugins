import {type ReactNode, use} from 'react'
import {type DocumentActionProps} from 'sanity'

import {DocumentActionPropsContext} from './pluginContexts'

function DocumentActionPropsProvider({
  children,
  value,
}: {
  children: ReactNode
  value: DocumentActionProps
}) {
  return (
    <DocumentActionPropsContext.Provider value={value}>
      {children}
    </DocumentActionPropsContext.Provider>
  )
}

function useDocumentActionProps(): DocumentActionProps {
  const context = use(DocumentActionPropsContext)
  if (context === undefined) {
    throw new Error('useDocumentActionProps must be used within a DocumentActionPropsProvider')
  }
  return context
}

export {DocumentActionPropsProvider, useDocumentActionProps}
