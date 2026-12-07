import {defineField, defineType} from 'sanity'

import {walkthroughPlugin} from '../../../../third-party/sanity-plugin-walkthrough/src'
import type {ThirdPartyExample} from './types'

export const walkthroughExample: ThirdPartyExample = {
  name: 'sanity-plugin-walkthrough',
  config: {
    plugins: [walkthroughPlugin()],
    schema: {
      types: [
        defineType({
          name: 'walkthroughDemo',
          title: 'Walkthrough demo',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
