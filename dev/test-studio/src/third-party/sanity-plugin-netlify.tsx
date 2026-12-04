import {defineField, defineType} from 'sanity'

import {netlifyTool} from '../../../../third-party/sanity-plugin-netlify/src'
import type {ThirdPartyExample} from './types'

export const netlifyExample: ThirdPartyExample = {
  name: 'sanity-plugin-netlify',
  config: {
    // Deploys need a Netlify site and build hook, not exercised
    plugins: [netlifyTool()],
    schema: {
      types: [
        defineType({
          name: 'netlifyDemo',
          title: 'Netlify demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
