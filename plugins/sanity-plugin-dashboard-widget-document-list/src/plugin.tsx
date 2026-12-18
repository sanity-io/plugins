import {DashboardWidgetContainer, type DashboardWidget, type LayoutConfig} from '@sanity/dashboard'
import {Card, Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'

import type {DocumentListConfig} from './DocumentList'

// Reaches Studio preview internals, which stay out of what a studio loads up front.
const DocumentList = lazy(() => import('./DocumentList'))

export interface DocumentListWidgetConfig extends DocumentListConfig {
  layout?: LayoutConfig
}

export function documentListWidget(config: DocumentListWidgetConfig): DashboardWidget {
  return {
    name: 'document-list-widget',
    component: function component() {
      return (
        <Suspense
          fallback={
            <DashboardWidgetContainer header={config.title ?? 'Last created'}>
              <Card padding={4}>
                <Flex justify="center">
                  <Spinner muted />
                </Flex>
              </Card>
            </DashboardWidgetContainer>
          }
        >
          <DocumentList {...config} />
        </Suspense>
      )
    },
    layout: config.layout,
  }
}
