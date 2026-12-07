import {defineField, defineType} from 'sanity'
import {structureTool} from 'sanity/structure'

import {
  createPageTreeDocumentList,
  definePageType,
  PageTreeField,
  type PageTreeConfig,
} from '../../../../third-party/@q42/sanity-plugin-page-tree/src'
import type {ThirdPartyExample} from './types'

const pageTreeConfig: PageTreeConfig = {
  rootSchemaType: 'q42PageTreeHome',
  pageSchemaTypes: ['q42PageTreeHome', 'q42PageTreeDemo'],
  titleFieldName: 'title',
  baseUrl: 'https://example.com',
}

const homePage = definePageType(
  defineType({
    name: 'q42PageTreeHome',
    title: 'Page tree home',
    type: 'document',
    fields: [defineField({name: 'title', type: 'string'})],
  }),
  pageTreeConfig,
  {isRoot: true},
)

const contentPage = definePageType(
  defineType({
    name: 'q42PageTreeDemo',
    title: 'Page tree demo',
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

export const q42PageTreeExample: ThirdPartyExample = {
  name: '@q42/sanity-plugin-page-tree',
  config: {
    plugins: [
      structureTool({
        name: 'page-tree',
        title: 'Page Tree',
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
