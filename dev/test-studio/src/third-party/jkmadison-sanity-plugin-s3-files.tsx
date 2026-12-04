import {defineField, defineType} from 'sanity'

import {s3Files} from '../../../../third-party/@jkmadison/sanity-plugin-s3-files/src/index.tsx'
import type {ThirdPartyExample} from './types'

export const jkmadisonS3FilesExample: ThirdPartyExample = {
  name: '@jkmadison/sanity-plugin-s3-files',
  config: {
    plugins: [s3Files({schemaPrefix: 's3-files', defaultAccept: {'*/*': []}})],
    schema: {
      types: [
        defineType({
          name: 'jkmadisonS3FilesDemo',
          title: 'S3 files demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({
              name: 'video',
              title: 'Video (S3)',
              type: 's3-files.media',
              options: {accept: 'video/*', storeOriginalFilename: true},
            }),
            defineField({
              name: 'anyFile',
              title: 'File (S3)',
              type: 's3-files.media',
              options: {accept: '*', storeOriginalFilename: true},
            }),
          ],
        }),
      ],
    },
  },
}
