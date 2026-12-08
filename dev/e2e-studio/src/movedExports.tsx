import {lazy, Suspense} from 'react'
import {definePlugin} from 'sanity'

const StandInTool = lazy(() => import('e2e-v6-style-plugin'))

function MovedExportsTool() {
  return (
    <Suspense fallback={null}>
      <StandInTool />
    </Suspense>
  )
}

/** Renders a dependency that imports exports v7 removed the v6 way, so e2e can check their stand-ins. */
export const movedExportsExample = definePlugin({
  name: 'e2e-moved-exports',
  tools: [{name: 'moved-exports', title: 'Moved exports', component: MovedExportsTool}],
})
