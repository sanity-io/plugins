import {lazy, Suspense} from 'react'

const LazyReferencedBy = lazy(() => import('./ReferencedBy.lazy'))

const ReferencedBy = (props) => {
  return (
    <Suspense fallback={null}>
      <LazyReferencedBy {...props} />
    </Suspense>
  )
}

export default ReferencedBy
