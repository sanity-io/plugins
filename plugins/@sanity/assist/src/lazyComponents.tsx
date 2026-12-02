import {Flex, Spinner} from '@sanity/ui'
import {lazy, Suspense} from 'react'
import type {BlockProps, DocumentInspectorProps, ObjectInputProps} from 'sanity'

import type AssistFormBlockLazy from './assistFormComponents/AssistFormBlock.lazy'

type AssistFormBlockModule = {default: typeof AssistFormBlockLazy}

let assistFormBlockModule: AssistFormBlockModule | undefined

export function loadAssistFormBlock(): Promise<AssistFormBlockModule> {
  return import('./assistFormComponents/AssistFormBlock.lazy').then((module) => {
    assistFormBlockModule = module
    return module
  })
}

const AssistInspectorImplementation = lazy(() => import('./assistInspector/AssistInspector.lazy'))
const AssistDocumentFormImplementation = lazy(
  () => import('./assistDocument/components/AssistDocumentForm.lazy'),
)
const InstructionInputImplementation = lazy(
  () => import('./assistDocument/components/instruction/InstructionInput.lazy'),
)

const inputFallback = (
  <Flex align="center" justify="center" padding={4}>
    <Spinner muted />
  </Flex>
)

export function AssistInspectorWrapper(props: DocumentInspectorProps) {
  return (
    <Suspense
      fallback={
        <Flex align="center" height="fill" justify="center" padding={4} sizing="border">
          <Spinner muted />
        </Flex>
      }
    >
      <AssistInspectorImplementation {...props} />
    </Suspense>
  )
}

// React suspends on the first render of a lazy component even when its chunk has loaded, because a
// promise only settles in a later microtask. Once `loadAssistFormBlock` has resolved, hand React a
// thenable that settles synchronously so the preloaded block renders without the fallback.
const AssistFormBlockImplementation = lazy(() => {
  const module = assistFormBlockModule
  if (!module) return loadAssistFormBlock()
  // Only `lazy()` ever receives this, and it calls `then` once without awaiting it.
  // oxlint-disable-next-line unicorn/no-thenable
  const settled = {then: (resolve: (value: AssistFormBlockModule) => void) => resolve(module)}
  // oxlint-disable-next-line no-unsafe-type-assertion
  return settled as unknown as Promise<AssistFormBlockModule>
})

// Renders the default block while the chunk loads, instead of suspending the Portable Text input.
// The block remounts when the chunk arrives, so `AssistLayout` preloads it before any form renders.
export function AssistFormBlock(props: BlockProps) {
  return (
    <Suspense fallback={props.renderDefault(props)}>
      <AssistFormBlockImplementation {...props} />
    </Suspense>
  )
}

export function AssistDocumentForm(props: ObjectInputProps) {
  return (
    <Suspense fallback={inputFallback}>
      <AssistDocumentFormImplementation {...props} />
    </Suspense>
  )
}

export function InstructionInput(props: ObjectInputProps) {
  return (
    <Suspense fallback={inputFallback}>
      <InstructionInputImplementation {...props} />
    </Suspense>
  )
}
