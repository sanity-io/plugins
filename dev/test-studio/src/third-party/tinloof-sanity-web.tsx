import {defineField, defineType, type StringInputProps} from 'sanity'

import {SanityImage, stringToPathname} from '../../../../third-party/@tinloof/sanity-web/src'
import type {ThirdPartyExample} from './types'

function SanityWebPreviewInput(props: StringInputProps) {
  const formatted = stringToPathname(props.value ?? 'Hello World')
  return (
    <div>
      {props.renderDefault(props)}
      <div style={{fontSize: 12, marginTop: 6, opacity: 0.75}}>
        stringToPathname: <code>{formatted}</code>
      </div>
      <SanityImage config={{dataset: 'plugins', projectId: 'ppsg7ml5'}} data={null} />
    </div>
  )
}

export const tinloofSanityWebExample: ThirdPartyExample = {
  name: '@tinloof/sanity-web',
  config: {
    plugins: [],
    schema: {
      types: [
        defineType({
          name: 'tinloofSanityWebDemo',
          title: 'Tinloof Sanity Web demo',
          type: 'document',
          fields: [
            defineField({
              name: 'title',
              type: 'string',
              components: {input: SanityWebPreviewInput},
            }),
          ],
        }),
      ],
    },
  },
}
