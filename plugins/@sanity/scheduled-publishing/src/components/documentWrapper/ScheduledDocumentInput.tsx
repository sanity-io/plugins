import {type ValidationMarker} from '@sanity/types'
import {type PropsWithChildren, Suspense, useMemo} from 'react'
import {type InputProps} from 'sanity'

import {ScheduleBanner} from './ScheduleBanner'

export function ScheduledDocumentInput(props: PropsWithChildren<InputProps>) {
  const {value, validation, children} = props
  const doc: {_id?: string} = value as unknown as {_id: string}

  const markers: ValidationMarker[] = useMemo(
    () =>
      validation.map((v) => ({
        level: v.level,
        path: v.path,
        item: {message: v.message},
        message: v.message,
      })),
    [validation],
  )

  return (
    <>
      {doc?._id ? (
        // The banner waits for the feature check, which must not hold up the form
        <Suspense fallback={null}>
          <ScheduleBanner id={doc._id} markers={markers} />
        </Suspense>
      ) : null}
      {children}
    </>
  )
}
