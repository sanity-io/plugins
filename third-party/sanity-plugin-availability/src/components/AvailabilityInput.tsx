import React, {lazy, Suspense} from 'react'

import {AvailabilityProps} from '../helpers/types'

const LazyAvailability = lazy(() => import('./Availability'))

export default function AvailabilityInput(props: AvailabilityProps) {
  return (
    <Suspense fallback={null}>
      <LazyAvailability {...props} />
    </Suspense>
  )
}
