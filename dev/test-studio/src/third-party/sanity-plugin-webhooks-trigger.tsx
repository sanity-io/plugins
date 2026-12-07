import {defineField, defineType} from 'sanity'

import {webhooksTrigger} from '../../../../third-party/sanity-plugin-webhooks-trigger/src'
import type {ThirdPartyExample} from './types'

export const webhooksTriggerExample: ThirdPartyExample = {
  name: 'sanity-plugin-webhooks-trigger',
  config: {
    plugins: [webhooksTrigger()],
    schema: {
      types: [
        defineType({
          name: 'webhooksTriggerDemo',
          title: 'Webhooks trigger demo',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
