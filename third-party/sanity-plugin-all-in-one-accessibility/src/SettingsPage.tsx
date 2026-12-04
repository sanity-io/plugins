import {lazy, Suspense} from 'react'
import {type Tool} from 'sanity'

import {type AllinOneAccessibilityOptions} from './types'

const LazySettingsPage = lazy(() => import('./plugin'))

export default function SettingsPage({tool}: {tool?: Tool<AllinOneAccessibilityOptions>}) {
  return (
    <Suspense fallback={null}>
      <LazySettingsPage tool={tool} />
    </Suspense>
  )
}
