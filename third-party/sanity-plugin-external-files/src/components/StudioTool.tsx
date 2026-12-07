import React, { lazy, Suspense } from 'react'
import { VendorConfiguration } from '../types'

const LazyStudioTool = lazy(() => import('./StudioTool.lazy'))

const StudioTool: React.FC<VendorConfiguration> = (props) => {
  return (
    <Suspense fallback={null}>
      <LazyStudioTool {...props} />
    </Suspense>
  )
}

export default StudioTool
