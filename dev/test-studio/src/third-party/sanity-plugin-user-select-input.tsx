import {defineField, defineType} from 'sanity'

import {userSelect} from '../../../../third-party/sanity-plugin-user-select-input/src'
import type {ThirdPartyExample} from './types'

export const userSelectInputExample: ThirdPartyExample = {
  name: 'sanity-plugin-user-select-input',
  config: {
    plugins: [userSelect()],
    schema: {
      types: [
        defineType({
          name: 'userSelectDemo',
          title: 'User select demo',
          type: 'document',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string'}),
            defineField({name: 'assignee', title: 'Assignee', type: 'userSelect'}),
          ],
        }),
      ],
    },
  },
}
