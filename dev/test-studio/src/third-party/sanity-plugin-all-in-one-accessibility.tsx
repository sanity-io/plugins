import {defineField, defineType} from 'sanity'

import {AllinOneAccessibilityPlugin} from '../../../../third-party/sanity-plugin-all-in-one-accessibility/src'
import type {ThirdPartyExample} from './types'

export const allInOneAccessibilityExample: ThirdPartyExample = {
  name: 'sanity-plugin-all-in-one-accessibility',
  config: {
    plugins: [AllinOneAccessibilityPlugin({websiteUrl: 'example.com'})],
    schema: {
      types: [
        defineType({
          name: 'allInOneAccessibilityDemo',
          title: 'All in One Accessibility demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
