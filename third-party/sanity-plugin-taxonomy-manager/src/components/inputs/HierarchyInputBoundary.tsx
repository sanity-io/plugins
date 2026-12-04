import {lazy, Suspense} from 'react'

import {LoadingBlock} from '../LoadingBlock'

import type {HierarchyInputProps} from './HierarchyInput'

const LazyHierarchyInput = lazy(() => import('./HierarchyInput.lazy'))

export function HierarchyInputBoundary(
  props: HierarchyInputProps & {
    componentName?: string
  },
) {
  return (
    <Suspense fallback={<LoadingBlock label="Loading input component…" />}>
      <LazyHierarchyInput {...props} />
    </Suspense>
  )
}
