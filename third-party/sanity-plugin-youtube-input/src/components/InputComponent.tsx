'use client'

import {Suspense, lazy} from 'react'
import {ObjectInputProps, ObjectSchemaType} from 'sanity'

export type YoutubeObject = {
  id: string
  title: string
  description: string
  publishedAt: string
  thumbnails: string[]
}

export type YoutubeInputProps = ObjectInputProps<YoutubeObject, ObjectSchemaType>

type Props = YoutubeInputProps & {apiKey: string}

const LazyYoutubeInputComponent = lazy(() => import('./InputComponent.lazy'))

export function YoutubeInputComponent(props: Props) {
  return (
    <Suspense fallback={null}>
      <LazyYoutubeInputComponent {...props} />
    </Suspense>
  )
}

export function createScopedInputComponent(apiKey: string) {
  return function ScopedInputComponent(props: YoutubeInputProps) {
    return <YoutubeInputComponent {...props} apiKey={apiKey} />
  }
}
