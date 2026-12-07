import {defineField, defineType} from 'sanity'

import {lighthousePlugin} from '../../../../third-party/sanity-lighthouse-plugin/src'
import type {ThirdPartyExample} from './types'

// Needs a Google PageSpeed Insights API key (configured via Studio secrets); not exercised.
export const sanityLighthouseExample: ThirdPartyExample = {
  name: 'sanity-lighthouse-plugin',
  config: {
    plugins: [lighthousePlugin()],
    schema: {
      types: [
        defineType({
          name: 'lighthouseDemo',
          title: 'Lighthouse demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
