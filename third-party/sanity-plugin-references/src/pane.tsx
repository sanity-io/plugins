import {lazy, Suspense} from 'react'
import {type UserViewComponent} from 'sanity/structure'

const LazyReferencesPane = lazy(() => import('./pane.lazy'))

/**
 * Structure Builder view component that displays documents referencing the current document.
 * Use this component with S.view.component() in your structure configuration.
 *
 * @example
 * ```ts
 * import { references, referencesView } from 'sanity-plugin-references'
 * import { LinkIcon } from '@sanity/icons/Link'
 *
 * S.document().views([
 *   S.view.form(),
 *   referencesView(S),
 * ])
 * ```
 */
export const ReferencesPane: UserViewComponent = (props) => (
  <Suspense fallback={null}>
    <LazyReferencesPane {...props} />
  </Suspense>
)
