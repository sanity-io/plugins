import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {
  createPageTreeDocumentList,
  definePageType,
  PageTreeField,
  type PageTreeConfig,
} from '../../../../third-party/@q42/sanity-plugin-computed-page-tree/src'
import type {ThirdPartyExample} from './types'

const pageTreeConfig: PageTreeConfig = {
  rootSchemaType: 'q42ComputedPageTreeHome',
  pageSchemaTypes: ['q42ComputedPageTreeHome', 'q42ComputedPageTreeDemo'],
  titleFieldName: 'title',
  baseUrl: 'https://example.com',
}

const homePage = definePageType(
  defineType({
    name: 'q42ComputedPageTreeHome',
    title: 'Computed page tree home',
    type: 'document',
    fields: [defineField({name: 'title', type: 'string'})],
  }),
  pageTreeConfig,
  {isRoot: true},
)

const contentPage = definePageType(
  defineType({
    name: 'q42ComputedPageTreeDemo',
    title: 'Computed page tree demo',
    type: 'document',
    fields: [
      defineField({name: 'title', type: 'string'}),
      defineField({
        name: 'relatedPage',
        title: 'Related page',
        type: 'reference',
        to: pageTreeConfig.pageSchemaTypes.map((type) => ({type})),
        components: {
          field: (props) => <PageTreeField {...props} config={pageTreeConfig} />,
        },
      }),
    ],
  }),
  pageTreeConfig,
)

export const q42ComputedPageTreeExample: ThirdPartyExample = {
  name: '@q42/sanity-plugin-computed-page-tree',
  config: {
    plugins: [
      structureTool({
        name: 'computed-page-tree',
        title: 'Computed Page Tree',
        structure: (S) =>
          S.list()
            .title('Website')
            .items([
              S.listItem()
                .title('Pages')
                .child(
                  createPageTreeDocumentList(S, {
                    config: pageTreeConfig,
                    extendDocumentList: (builder) => builder.id('pages').title('Pages'),
                  }),
                ),
            ]),
      }),
    ],
    schema: {
      types: [homePage, contentPage],
    },
  },
}
