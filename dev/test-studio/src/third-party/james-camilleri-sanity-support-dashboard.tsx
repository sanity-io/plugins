import {defineField, defineType} from 'sanity'

import {
  SUPPORT_LEVEL,
  supportDashboardTool,
} from '../../../../third-party/@james-camilleri/sanity-support-dashboard/src'
import type {ThirdPartyExample} from './types'

export const jamesCamilleriSupportDashboardExample: ThirdPartyExample = {
  name: '@james-camilleri/sanity-support-dashboard',
  config: {
    plugins: [
      supportDashboardTool({
        expiry: '2027-06-01',
        functionUrl: '/api/support-issues',
        level: SUPPORT_LEVEL.STANDARD,
      }),
    ],
    schema: {
      types: [
        defineType({
          name: 'jamesCamilleriSupportDashboardDemo',
          title: 'Support dashboard demo',
          type: 'document',
          fields: [defineField({name: 'title', type: 'string'})],
        }),
      ],
    },
  },
}
