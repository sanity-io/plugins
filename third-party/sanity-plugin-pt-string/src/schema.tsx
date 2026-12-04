import {lazy, Suspense} from 'react'
import {type ArrayDefinition, defineType, type PortableTextInputProps} from 'sanity'
import {PtStringOptions} from './types'

const LazyInputComponent = lazy(() => import('./InputComponent.lazy'))

function PtStringInput(props: PortableTextInputProps & {schemaType: {options?: PtStringOptions}}) {
  return (
    <Suspense fallback={null}>
      <LazyInputComponent {...props} />
    </Suspense>
  )
}

/**
 * @public
 */
const ptStringTypeName = 'pt-string' as const

/**
 * @public
 */
export interface PtStringDefinition
  extends Omit<ArrayDefinition, 'type' | 'of' | 'options' | 'decorators'> {
  type: typeof ptStringTypeName
  options?: PtStringOptions
}

declare module '@sanity/types' {
  // makes type: 'ptString' narrow correctly when using defineType/defineField/defineArrayMember
  export interface IntrinsicDefinitions {
    ptString: PtStringDefinition
  }
}

/**
 * @public
 */
export const ptStringType = defineType({
  type: 'array',
  name: ptStringTypeName,
  components: {input: PtStringInput as any},
  of: [
    {
      type: 'block',
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
          {title: 'Code', value: 'code'},
          {title: 'Underline', value: 'underline'},
          {title: 'Strike', value: 'strike-through'},
        ],
      },
    },
  ],
})
