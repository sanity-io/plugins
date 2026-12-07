import {defineArrayMember, defineField, defineType} from 'sanity'

import {
  copyPaste,
  copyPastePlugin,
} from '../../../../third-party/@superside-oss/sanity-plugin-copy-paste/src'
import type {ThirdPartyExample} from './types'

export const supersideOssCopyPasteExample: ThirdPartyExample = {
  name: '@superside-oss/sanity-plugin-copy-paste',
  config: {
    plugins: [copyPastePlugin()],
    schema: {
      types: [
        copyPaste,
        defineType({
          name: 'supersideOssCopyPasteDemo',
          title: 'Copy paste demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'copyPaste', type: 'copypaste'}),
            defineField({
              name: 'blocks',
              type: 'array',
              of: [
                defineArrayMember({
                  name: 'demoBlock',
                  type: 'object',
                  fields: [
                    defineField({name: 'heading', type: 'string'}),
                    defineField({name: 'copyPaste', type: 'copypaste'}),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    },
  },
}
