import { lazy, Suspense } from "react"
import type { ImageValue, ImageSchemaType, ObjectInputProps } from "sanity"

// The input imports Studio internals that may only load lazily
const ImageFieldInputImplementation = lazy(() => import("./ImageFieldInput.lazy"))

export const ImageFieldInput = (
  props: ObjectInputProps<ImageValue, ImageSchemaType>,
) => (
  <Suspense fallback={null}>
    <ImageFieldInputImplementation {...props} />
  </Suspense>
)
