import {Flex} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import {DiffComponent, DiffProps, ObjectDiff} from 'sanity'

import {IconManagerType} from '../../types/IconManagerType'

// The diff imports Studio internals that may only load lazily
const IconDiffChangeList = lazy(() => import('./IconDiffChangeList'))
const IconDiffWrapper = lazy(() => import('./IconDiffWrapper'))

const IconManagerFieldDiff: DiffComponent<ObjectDiff<IconManagerType>> =
  function IconManagerFieldDiff(props: DiffProps<ObjectDiff<IconManagerType>>) {
    return (
      <Suspense fallback={null}>
        <Flex direction='column'>
          <IconDiffWrapper {...props} />
          <IconDiffChangeList {...props} />
        </Flex>
      </Suspense>
    )
  }

export default IconManagerFieldDiff
