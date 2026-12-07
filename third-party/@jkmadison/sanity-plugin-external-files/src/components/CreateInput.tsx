import { lazy, Suspense } from 'react'
import { ObjectInputProps } from 'sanity'
import { SanityUpload, VendorConfiguration } from '../types'

const ExternalDamInputInner = lazy(() => import('./ExternalDamInput'))

/**
 * Lets editors choose assets from external DAM inside the document editor.
 */
export default function createInput(vendorConfig: VendorConfiguration) {
  return function ExternalDamInput(props: ObjectInputProps<SanityUpload>) {
    return (
      <Suspense fallback={null}>
        <ExternalDamInputInner {...props} vendorConfig={vendorConfig} />
      </Suspense>
    )
  }
}
