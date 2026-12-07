'use client'

import {Suspense, lazy, type ReactNode} from 'react'

const LazyYouTubeDocumentsTool = lazy(() => import('./YouTubeDocumentsTool.lazy'))

export function YouTubeDocumentsToolBoundary(): ReactNode {
  return (
    <Suspense fallback={null}>
      <LazyYouTubeDocumentsTool />
    </Suspense>
  )
}
