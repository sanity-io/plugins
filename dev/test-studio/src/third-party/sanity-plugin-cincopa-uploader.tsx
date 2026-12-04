import {defineField, defineType} from 'sanity'

import {cincopaUploader} from '../../../../third-party/sanity-plugin-cincopa-uploader/src'
import type {ThirdPartyExample} from './types'

// Needs SANITY_STUDIO_CINCOPA_API_TOKEN to load the Cincopa library iframe; not exercised.
export const cincopaUploaderExample: ThirdPartyExample = {
  name: 'sanity-plugin-cincopa-uploader',
  config: {
    plugins: [cincopaUploader({})],
    schema: {
      types: [
        defineType({
          name: 'cincopaUploaderDemo',
          title: 'Cincopa Uploader demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'video',
              title: 'Cincopa Asset',
              type: 'cincopa_asset',
            }),
            defineField({
              name: 'uploader',
              title: 'Cincopa Uploader',
              type: 'cincopa.uploader',
            }),
          ],
        }),
      ],
    },
  },
}
