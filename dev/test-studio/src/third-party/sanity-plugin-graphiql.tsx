import {defineField, defineType} from 'sanity'

import {graphiQLTool} from '../../../../third-party/sanity-plugin-graphiql/src'
import type {ThirdPartyExample} from './types'

export const graphiqlExample: ThirdPartyExample = {
  name: 'sanity-plugin-graphiql',
  config: {
    plugins: [graphiQLTool({apiVersion: '2024-01-01'})],
    schema: {
      types: [
        defineType({
          name: 'graphiqlDemo',
          title: 'GraphiQL demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
