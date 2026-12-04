import {defineField, defineType} from 'sanity'

import {webhooks} from '../../../../third-party/sanity-plugin-webhooks/src'
import type {ThirdPartyExample} from './types'

export const webhooksExample: ThirdPartyExample = {
  name: 'sanity-plugin-webhooks',
  config: {
    plugins: [webhooks()],
    schema: {
      types: [
        defineType({
          name: 'webhooksDemo',
          title: 'Webhooks demo',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
