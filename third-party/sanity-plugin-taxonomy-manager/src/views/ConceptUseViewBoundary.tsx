import {lazy, Suspense} from 'react'
import type {UserViewComponent} from 'sanity/structure'

import {LoadingBlock} from '../components/LoadingBlock'

const LazyConceptUseView = lazy(() => import('./ConceptUseView.lazy'))

export const ConceptUseViewBoundary: UserViewComponent<Record<string, never>> = (props) => {
  return (
    <Suspense fallback={<LoadingBlock label="Loading usage…" />}>
      <LazyConceptUseView {...props} />
    </Suspense>
  )
}
