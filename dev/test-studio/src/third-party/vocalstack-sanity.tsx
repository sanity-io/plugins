import {defineField, defineType} from 'sanity'

import {TRANSCRIPT_TYPE, vocalstack} from '../../../../third-party/@vocalstack/sanity/src'
import type {ThirdPartyExample} from './types'

export const vocalstackSanityExample: ThirdPartyExample = {
  name: '@vocalstack/sanity',
  config: {
    plugins: [vocalstack({handlerURL: 'https://example.com/api/vocalstack'})],
    schema: {
      types: [
        defineType({
          name: 'vocalstackSanityDemo',
          title: 'VocalStack Sanity demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'audio', type: 'file'}),
            defineField({name: 'transcript', type: TRANSCRIPT_TYPE}),
          ],
        }),
      ],
    },
  },
}
