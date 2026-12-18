import {TranslateIcon} from '@sanity/icons/Translate'
import {Button} from '@sanity/ui'
import {lazy, Suspense} from 'react'

import type {DocumentInternationalizationMenuProps} from '../types'

const DocumentInternationalizationMenuImplementation = lazy(
  () => import('./DocumentInternationalizationMenu.lazy'),
)

export function DocumentInternationalizationMenu(
  props: DocumentInternationalizationMenuProps,
): React.JSX.Element {
  return (
    <Suspense fallback={<Button text="Translations" mode="bleed" disabled icon={TranslateIcon} />}>
      <DocumentInternationalizationMenuImplementation {...props} />
    </Suspense>
  )
}
