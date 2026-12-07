import {lazy, Suspense} from 'react'

import {LinkInputProps} from '../types'

const LinkInputImplementation = lazy(() =>
  import('./LinkInput').then((m) => ({default: m.LinkInput})),
)

export function LinkInput(props: LinkInputProps) {
  return (
    <Suspense fallback={null}>
      <LinkInputImplementation {...props} />
    </Suspense>
  )
}
