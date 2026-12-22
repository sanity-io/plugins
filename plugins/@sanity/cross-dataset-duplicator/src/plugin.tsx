import {definePlugin} from 'sanity'

import {DuplicateToAction} from './actions/DuplicateToAction'
import {ConfigProvider} from './context/ConfigProvider'
import {DEFAULT_CONFIG} from './helpers/constants'
import {crossDatasetDuplicatorTool} from './tool'
import type {PluginConfig} from './types'

/**
 * Plugin: Cross Dataset Duplicator
 * @public
 * @deprecated This plugin stores an API token in the dataset. See the README for how to migrate.
 */
export const crossDatasetDuplicator = definePlugin<Partial<PluginConfig> | void>((config = {}) => {
  const pluginConfig = {...DEFAULT_CONFIG, ...config}
  const {types} = pluginConfig

  return {
    name: '@sanity/cross-dataset-duplicator',
    tools: (prev) => (pluginConfig.tool ? [...prev, crossDatasetDuplicatorTool()] : prev),
    studio: {
      components: {
        layout: (props) => <ConfigProvider {...props} pluginConfig={pluginConfig} />,
      },
    },
    document: {
      actions: (prev, {schemaType}) => {
        return types && types.includes(schemaType) ? [...prev, DuplicateToAction] : prev
      },
    },
  }
})
