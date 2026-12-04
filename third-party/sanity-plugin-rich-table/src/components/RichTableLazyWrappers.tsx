import {lazy, Suspense} from 'react'
import type {BlockProps, ObjectFieldProps, ObjectInputProps} from 'sanity'

import type {RichTableType} from '../schemas/richTable.object'
import LoadingIndicator from './LoadingIndicator'

const LazyRichTableInput = lazy(() => import('./RichTableInput.lazy'))
const LazyRichTableBock = lazy(() => import('./RichTableBock.lazy'))
const LazyRichTableField = lazy(() => import('./RichTableField.lazy'))

export function RichTableInputLazy(
  props: ObjectInputProps<RichTableType> & {
    isInPortableText?: boolean
    portableTextSchemaTypeName?: string
  },
) {
  return (
    <Suspense fallback={<LoadingIndicator />}>
      <LazyRichTableInput {...props} />
    </Suspense>
  )
}

export function RichTableBockLazy(props: BlockProps) {
  return (
    <Suspense fallback={props.renderDefault(props)}>
      <LazyRichTableBock {...props} />
    </Suspense>
  )
}

export function RichTableFieldLazy(props: ObjectFieldProps) {
  return (
    <Suspense fallback={props.renderDefault(props)}>
      <LazyRichTableField {...props} />
    </Suspense>
  )
}
