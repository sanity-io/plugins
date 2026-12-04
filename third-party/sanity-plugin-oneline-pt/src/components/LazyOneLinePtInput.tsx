import {type JSX, lazy, Suspense} from 'react'
import {type ArrayOfObjectsInputProps} from 'sanity'

// The input imports Studio internals that may only load lazily
const OneLinePtInputImplementation = lazy(() => import('./OneLinePtInput.lazy'))

export function OneLinePtInput(props: ArrayOfObjectsInputProps): JSX.Element {
  return (
    <Suspense fallback={null}>
      <OneLinePtInputImplementation {...props} />
    </Suspense>
  )
}
