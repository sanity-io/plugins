import React, { lazy, Suspense } from 'react'
import { VendorConfiguration } from '../types'

const StudioToolInner = lazy(() => import('./StudioToolInner'))

const StudioTool: React.FC<VendorConfiguration> = (props) => {
  return (
    <Suspense fallback={null}>
      <StudioToolInner {...props} />
    </Suspense>
  )
}

export default StudioTool
