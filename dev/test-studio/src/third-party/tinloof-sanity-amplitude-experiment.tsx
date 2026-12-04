import {defineField, defineType} from 'sanity'

import {amplitudeExperiment} from '../../../../third-party/@tinloof/sanity-amplitude-experiment/src'
import type {ThirdPartyExample} from './types'

export const tinloofAmplitudeExperimentExample: ThirdPartyExample = {
  name: '@tinloof/sanity-amplitude-experiment',
  config: {
    plugins: [amplitudeExperiment()],
    schema: {
      types: [
        defineType({
          name: 'tinloofAmplitudeExperimentDemo',
          title: 'Amplitude experiment demo',
          type: 'document',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'experiment', type: 'amplitude-experiment'}),
          ],
        }),
      ],
    },
  },
}
