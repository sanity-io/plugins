import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {SocialPreview} from '../../../../third-party/sanity-plugin-social-preview/src'
import type {ThirdPartyExample} from './types'

export const socialPreviewExample: ThirdPartyExample = {
  name: 'sanity-plugin-social-preview',
  config: {
    plugins: [
      structureTool({
        name: 'social-preview-structure',
        title: 'Social Preview',
        defaultDocumentNode: (S) =>
          S.document().views([
            S.view.form(),
            S.view
              .component(
                SocialPreview({
                  prepareData: (doc) => ({
                    title: String(doc.title || 'Sample Social Title'),
                    description: String(
                      doc.description ||
                        'Sample description for Google, X, Facebook, and LinkedIn previews.',
                    ),
                    url: 'https://example.com/posts/sample-post',
                    image: doc.image as never,
                  }),
                }),
              )
              .title('Social & SEO'),
          ]),
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'socialPreviewDemo',
          title: 'Social preview demo',
          type: 'document',
          initialValue: {
            title: 'Sample Social Preview Title',
            description: 'Sample description shown in Google, Facebook, X, and LinkedIn cards.',
          },
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'description', title: 'Description', type: 'text'}),
            defineField({name: 'image', title: 'Image', type: 'image'}),
          ],
        }),
      ],
    },
  },
}
