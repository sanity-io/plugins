import {useLanguageFilterStudioContext} from '@sanity/language-filter'
import {
  createContext,
  type PropsWithChildren,
  type ReactElement,
  use,
  useContext,
  useDeferredValue,
  useMemo,
} from 'react'
import {useClient, useWorkspace} from 'sanity'
// Loaded eagerly until SAPP-5163 moves this behind lazy().
import {useDocumentPane} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

import {createCacheKey, createOrGetPromise, setFunctionCache} from '../cache'
import {CONFIG_DEFAULT} from '../constants'
import type {Language, PluginConfig} from '../types'
import {getSelectedValue} from './getSelectedValue'

// This provider makes the plugin config available to all components in the document form
// But with languages resolved and filtered languages updated base on @sanity/language-filter

export type InternationalizedArrayContextProps = Required<PluginConfig> & {
  languages: Language[]
  filteredLanguages: Language[]
}

const InternationalizedArrayContext = createContext<InternationalizedArrayContextProps>({
  ...CONFIG_DEFAULT,
  languages: [],
  filteredLanguages: [],
})

export function useInternationalizedArrayContext(): InternationalizedArrayContextProps {
  return useContext(InternationalizedArrayContext)
}

type InternationalizedArrayProviderProps = {
  internationalizedArray: Required<PluginConfig>
  documentType: string
}

export function InternationalizedArrayProvider(
  props: PropsWithChildren<InternationalizedArrayProviderProps>,
): ReactElement {
  const {internationalizedArray, documentType} = props

  const client = useClient({apiVersion: internationalizedArray.apiVersion})
  const workspace = useWorkspace()
  const {formState} = useDocumentPane()
  const deferredDocument = useDeferredValue(formState?.value)
  const selectedValue = useMemo(
    () => getSelectedValue(internationalizedArray.select, deferredDocument),
    [internationalizedArray.select, deferredDocument],
  )

  // Use a stable workspace identifier to prevent unnecessary re-renders
  const workspaceId = useMemo(() => {
    // Use workspace name if available, otherwise create a stable hash
    if (workspace?.name) {
      return workspace.name
    }
    // Create a stable hash from workspace properties that matter for caching
    const workspaceKey = {
      name: workspace?.name,
      title: workspace?.title,
      // Add other stable properties as needed
    }
    return JSON.stringify(workspaceKey)
  }, [workspace])

  // Memoize the cache key to prevent expensive JSON.stringify calls
  const cacheKey = useMemo(
    () => createCacheKey(selectedValue, workspaceId),
    [selectedValue, workspaceId],
  )

  // Fetch or return languages
  const languagesPromise = useMemo(() => {
    if (Array.isArray(internationalizedArray.languages)) {
      return null // Return null for synchronous arrays
    }

    // Create or get cached promise for React.use
    return createOrGetPromise(async () => {
      if (typeof internationalizedArray.languages === 'function') {
        const result = await internationalizedArray.languages(client, selectedValue)
        // Populate function cache for use outside React context
        setFunctionCache(internationalizedArray.languages, selectedValue, result, workspaceId)
        return result
      }
      return internationalizedArray.languages
    }, cacheKey)
  }, [internationalizedArray, client, selectedValue, workspaceId, cacheKey])

  // Use React.use to handle the promise with Suspense, or return array directly
  const languages = languagesPromise
    ? use(languagesPromise)
    : // oxlint-disable-next-line typescript-eslint/no-unsafe-type-assertion
      (internationalizedArray.languages as Language[])

  // Filter out some languages if language filter is enabled
  const {selectedLanguageIds, options: languageFilterOptions} = useLanguageFilterStudioContext()

  const filteredLanguages = useMemo(() => {
    const languageFilterEnabled = languageFilterOptions.documentTypes.includes(documentType)

    return languageFilterEnabled
      ? languages.filter((language) => selectedLanguageIds.includes(language.id))
      : languages
  }, [documentType, languageFilterOptions, languages, selectedLanguageIds])

  const context = useMemo(
    () => ({...internationalizedArray, languages, filteredLanguages}),
    [filteredLanguages, internationalizedArray, languages],
  )

  return (
    <InternationalizedArrayContext.Provider value={context}>
      {props.children}
    </InternationalizedArrayContext.Provider>
  )
}
