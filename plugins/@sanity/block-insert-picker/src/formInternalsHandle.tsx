import {lazy, type ReactNode, Suspense, useCallback, useState} from 'react'
import type {useResolveInitialValueForType} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import type {FormInternalsBridgeProps} from './formInternals'

export type FormInternals = {
  openBlockOnInsert: (blockKey: string) => void
  resolveInitialValueForType: ReturnType<typeof useResolveInitialValueForType>
}

const FormInternalsBridge = lazy<(props: FormInternalsBridgeProps) => null>(
  () => import('./formInternals.lazy'),
)

/**
 * Holds the lazily loaded form internals. Behaviors register eagerly and read
 * them through `current()`, or wait for them with `ready()` when a keystroke
 * lands before their chunk has loaded.
 */
export class FormInternalsHandle {
  #internals: FormInternals | null = null
  #resolve: (internals: FormInternals) => void = () => {}
  #ready: Promise<FormInternals> = this.#pending()

  #pending(): Promise<FormInternals> {
    return new Promise((resolve) => {
      this.#resolve = resolve
    })
  }

  current(): FormInternals | null {
    return this.#internals
  }

  ready(): Promise<FormInternals> {
    return this.#ready
  }

  set(internals: FormInternals | null): void {
    if (internals) {
      this.#internals = internals
      this.#resolve(internals)
      this.#ready = Promise.resolve(internals)
    } else if (this.#internals) {
      this.#internals = null
      this.#ready = this.#pending()
    }
  }
}

/**
 * Loads the form internals under their own Suspense boundary. Render the
 * returned `bridge` alongside the component that uses `handle`.
 */
export function useFormInternals(): {bridge: ReactNode; handle: FormInternalsHandle} {
  const [handle] = useState(() => new FormInternalsHandle())
  const onReady = useCallback((internals: FormInternals | null) => handle.set(internals), [handle])
  return {
    bridge: (
      <Suspense fallback={null}>
        <FormInternalsBridge onReady={onReady} />
      </Suspense>
    ),
    handle,
  }
}
