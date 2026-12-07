import {defineField, defineType} from 'sanity'

import {openaiImageAsset} from '../../../../third-party/sanity-plugin-asset-source-openai/src'
import type {ThirdPartyExample} from './types'

// Needs an OpenAI API key to generate images; placeholder used here (not exercised).
export const assetSourceOpenaiExample: ThirdPartyExample = {
  name: 'sanity-plugin-asset-source-openai',
  config: {
    plugins: [openaiImageAsset({API_KEY: 'placeholder-needs-a-key-not-exercised'})],
    schema: {
      types: [
        defineType({
          name: 'assetSourceOpenaiDemo',
          title: 'Asset source OpenAI demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'image', type: 'image'}),
          ],
        }),
      ],
    },
  },
}
