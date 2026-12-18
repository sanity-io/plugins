import {createContext, useContext} from 'react'
import type {PatchEvent} from 'sanity'

import {CONFIG_DEFAULT} from '../constants'
import type {Language, PluginConfig} from '../types'

// This context makes the plugin config available to all components in the document form
// But with languages resolved and filtered languages updated base on @sanity/language-filter

export type InternationalizedArrayContextProps = Required<PluginConfig> & {
  languages: Language[]
  filteredLanguages: Language[]
  /** Patches the document open in the document pane */
  onDocumentChange: (event: PatchEvent) => void
  documentReadOnly: boolean
}

export const InternationalizedArrayContext = createContext<InternationalizedArrayContextProps>({
  ...CONFIG_DEFAULT,
  languages: [],
  filteredLanguages: [],
  onDocumentChange: () => {},
  documentReadOnly: true,
})

export function useInternationalizedArrayContext(): InternationalizedArrayContextProps {
  return useContext(InternationalizedArrayContext)
}
