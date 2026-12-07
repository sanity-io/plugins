import {defineField, defineType} from 'sanity'

import {vercelDeployTool} from '../../../../third-party/sanity-plugin-vercel-deploy/src'
import type {ThirdPartyExample} from './types'

export const vercelDeployExample: ThirdPartyExample = {
  name: 'sanity-plugin-vercel-deploy',
  config: {
    plugins: [vercelDeployTool()],
    schema: {
      types: [
        defineType({
          name: 'vercelDeployDemo',
          title: 'Vercel deploy demo',
          type: 'document',
          fields: [defineField({name: 'title', title: 'Title', type: 'string'})],
        }),
      ],
    },
  },
}
