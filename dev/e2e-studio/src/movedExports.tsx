import {lazy, Suspense} from 'react'
import {definePlugin} from 'sanity'

const StandInTool = lazy(() => import('./movedExports/StandInTool'))

function MovedExportsTool() {
  return (
    <Suspense fallback={null}>
      <StandInTool />
    </Suspense>
  )
}

/** Renders exports v7 removed the way a v6 studio imports them, so e2e can check their stand-ins. */
export const movedExportsExample = definePlugin({
  name: 'e2e-moved-exports',
  tools: [{name: 'moved-exports', title: 'Moved exports', component: MovedExportsTool}],
})
