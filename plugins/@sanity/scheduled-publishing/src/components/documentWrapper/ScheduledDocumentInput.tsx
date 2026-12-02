import {type ValidationMarker} from '@sanity/types'
import {lazy, type PropsWithChildren, Suspense, useMemo} from 'react'
import {type InputProps} from 'sanity'

const ScheduleBanner = lazy(() => import('./ScheduleBanner.lazy'))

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
        // The banner loads on demand and waits for the feature check, neither of which may hold up the form
        <Suspense fallback={null}>
          <ScheduleBanner id={doc._id} markers={markers} />
        </Suspense>
      ) : null}
      {children}
    </>
  )
}
