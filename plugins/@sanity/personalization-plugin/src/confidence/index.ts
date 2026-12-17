import '@sanity/ui/styles.css'
import {definePlugin, isObjectInputProps} from 'sanity'

import {fieldLevelExperiments as baseFieldLevelExperiments} from '../fieldExperiments'
import {flattenSchemaType} from '../utils/flattenSchemaType'
import {CONFIDENCE_CONFIG_DEFAULT, ConfidenceProvider} from './components/ConfidenceContext'
import type {ConfidenceFieldLevelConfig} from './types'
import {getExperiments} from './utils'

export const fieldLevelExperiments = definePlugin<ConfidenceFieldLevelConfig>((config) => {
  const pluginConfig = {...CONFIDENCE_CONFIG_DEFAULT, ...config}
  const {fields, region, confidenceClient, labels} = pluginConfig
  return {
    name: 'sanity-confidence-personalization-plugin-field-level-experiments',
    plugins: [
      baseFieldLevelExperiments({
        fields,
        experiments: (client) => getExperiments({client, region, confidenceClient, labels}),
      }),
    ],

    form: {
      components: {
        input: (props) => {
          const isRootInput = props.id === 'root' && isObjectInputProps(props)

          if (!isRootInput) {
            return props.renderDefault(props)
          }

          const flatFieldTypeNames = flattenSchemaType(props.schemaType).map(
            (field) => field.type.name,
          )

          const hasExperiment = flatFieldTypeNames.some((name) => name.startsWith('experiment'))

          if (!hasExperiment) {
            return props.renderDefault(props)
          }

          const providerProps = {
            ...props,
            confidenceFieldPluginConfig: {
              ...pluginConfig,
            },
          }
          return ConfidenceProvider(providerProps)
        },
      },
    },
  }
})
