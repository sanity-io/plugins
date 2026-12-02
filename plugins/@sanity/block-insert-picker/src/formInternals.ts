import {useEffect} from 'react'
import {useResolveInitialValueForType} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import type {FormInternals} from './formInternalsHandle'
import {useOpenBlockOnInsert} from './openBlockOnInsert'

export type FormInternalsBridgeProps = {
  /** Receives the form internals once mounted, and `null` on unmount. */
  onReady: (internals: FormInternals | null) => void
}

/**
 * Hands the Studio form hooks the picker and the input rules need to a parent
 * that must not statically import their private Studio entry.
 */
export function FormInternalsBridge({onReady}: FormInternalsBridgeProps): null {
  const openBlockOnInsert = useOpenBlockOnInsert()
  const resolveInitialValueForType = useResolveInitialValueForType()
  useEffect(() => {
    onReady({openBlockOnInsert, resolveInitialValueForType})
    return () => onReady(null)
  }, [onReady, openBlockOnInsert, resolveInitialValueForType])
  return null
}
