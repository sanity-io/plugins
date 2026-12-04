import {defineArrayMember, defineField, defineType} from 'sanity'

import {appleNews} from '../../../../third-party/@planetary/sanity-plugin-apple-news/src'
import type {ThirdPartyExample} from './types'

export const planetaryAppleNewsExample: ThirdPartyExample = {
  name: '@planetary/sanity-plugin-apple-news',
  config: {
    plugins: [
      appleNews({
        schema: {
          planetaryAppleNewsDemo: {},
        },
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'planetaryAppleNewsDemo',
          title: 'Apple News demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'subtitle', type: 'string'}),
            defineField({name: 'thumbnail', type: 'image'}),
            defineField({
              name: 'body',
              type: 'array',
              of: [defineArrayMember({type: 'block'})],
            }),
          ],
        }),
      ],
    },
  },
}
