import {defineField, defineType} from 'sanity'

import {geminiAIImages} from '../../../../third-party/sanity-plugin-gemini-ai-images/src'
import type {ThirdPartyExample} from './types'

// Needs a Gemini API key / backend adapter to generate images; placeholder used here (not exercised).
export const geminiAiImagesExample: ThirdPartyExample = {
  name: 'sanity-plugin-gemini-ai-images',
  config: {
    plugins: [
      geminiAIImages({
        apiKey: 'placeholder-needs-a-key-not-exercised',
        enableStandaloneTool: true,
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'geminiAiImagesDemo',
          title: 'Gemini AI Images demo',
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
