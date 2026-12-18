import {lazy} from 'react'
import {useSchema, type DocumentLayoutProps} from 'sanity'

import type {PluginConfig} from '../types'
import {hasInternationalizedArrayField} from '../utils/hasInternationalizedArrayField'

// Reaches Studio document-pane internals, which stay out of what a studio loads up front. It has no
// `Suspense` of its own: it suspends into the document pane's boundary around document layouts,
// which shows the pane's loading state, where a boundary here would hide or remount the form.
const InternationalizedArrayProvider = lazy(() => import('./InternationalizedArrayProvider'))

export function InternationalizedArrayLayout(
  props: DocumentLayoutProps & {pluginConfig: Required<PluginConfig>},
) {
  const schema = useSchema()
  const schemaType = schema.get(props.documentType)

  if (!schemaType) {
    console.error(`Schema type not found: ${props.documentType}`)
    return props.renderDefault(props)
  }

  const hasInternationalizedArray = hasInternationalizedArrayField(schemaType)
  if (hasInternationalizedArray && props.pluginConfig.includeForDocumentType(props.documentType)) {
    return (
      <InternationalizedArrayProvider
        internationalizedArray={props.pluginConfig}
        documentType={props.documentType}
      >
        {props.renderDefault(props)}
      </InternationalizedArrayProvider>
    )
  }

  return props.renderDefault(props)
}
