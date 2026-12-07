import {defineField, defineType} from 'sanity'

import {wistiaInput} from '../../../../third-party/sanity-plugin-wistia-input/src'
import type {ThirdPartyExample} from './types'

export const wistiaInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-wistia-input',
  config: {
    plugins: [wistiaInput({token: 'demo-token'})],
    schema: {
      types: [
        defineType({
          name: 'wistiaInputDemo',
          title: 'Wistia input demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'video', title: 'Video', type: 'wistiaMedia'}),
          ],
        }),
      ],
    },
  },
}
