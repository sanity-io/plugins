import type {CompactViewProps, PortalConfig, AdditionalInfo} from '@bynder/compact-view'
import {Box, Button, Flex} from '@sanity/ui'
import {useState, lazy, useTransition} from 'react'
import {type ObjectInputProps, PatchEvent, set, unset} from 'sanity'

import type {BynderAssetOptions, BynderAssetValue} from '../schema/bynder.asset'
import {mergeCompactViewOptions, resolveBynderAssetValue} from '../utils/asset'

import './BynderInput.css'

const VideoPlayer = lazy(() => import('./VideoPlayer'))
const BynderModalLayout = lazy(() => import('./BynderModalLayout'))

export interface BynderConfig {
  portalConfig: PortalConfig
  compactViewOptions: Omit<CompactViewProps, 'onSuccess'>
  /**
   * Studio-wide default for whether the full raw Bynder asset payload is
   * persisted onto documents (in addition to the canonical schema fields).
   * Field-level `persistRawFields` in `BynderAssetOptions` overrides this.
   * Defaults to `true` to preserve existing behavior.
   */
  persistRawFields?: boolean
}

export interface BynderInputProps extends ObjectInputProps<BynderAssetValue> {
  pluginConfig: BynderConfig
}

export function BynderInput(props: BynderInputProps): React.JSX.Element {
  const {value, readOnly, schemaType, pluginConfig, onChange} = props
  const [isOpen, setIsOpen] = useState(false)

  // Merge field-level options with global plugin config
  // oxlint-disable-next-line no-unsafe-type-assertion
  const fieldOptions = schemaType.options as BynderAssetOptions | undefined
  const compactViewOptions = mergeCompactViewOptions(pluginConfig, fieldOptions)

  const removeValue = () => {
    onChange(PatchEvent.from([unset()]))
  }

  const onSuccess = (assets: unknown[], addInfo: AdditionalInfo) => {
    const asset = assets[0]
    if (!asset) {
      setIsOpen(false)
      return
    }

    const persistRawFields = fieldOptions?.persistRawFields ?? pluginConfig.persistRawFields ?? true

    const applyAsset = async () => {
      const mediaData = await resolveBynderAssetValue(asset, addInfo, {
        schemaTypeName: schemaType.name,
        key: value?._key,
        persistRawFields,
      })
      onChange(PatchEvent.from([set(mediaData)]))
      setIsOpen(false)
    }
    void applyAsset()
  }

  let preview
  if (value) {
    if (value.type === 'VIDEO') {
      preview = (
        <VideoPlayer controls poster={value.previewImg} sources={[{src: value.previewUrl ?? ''}]} />
      )
    }
    if (value.type === 'IMAGE' || value.type === 'DOCUMENT') {
      preview = (
        <img
          alt="preview"
          src={value.previewUrl}
          style={{width: 'auto', height: '100%', maxHeight: '20rem'}}
        />
      )
      // TODO: Add preview for audio types and empty state
    }
  }

  const [loading, startTransition] = useTransition()
  const [shouldLoad, setShouldLoad] = useState(false)
  const openCompactView = () => {
    // We want the button to show a loading state if it takes a while to lazy load the modal
    startTransition(() => setShouldLoad(true))
    // Opening the modal should never trigger a loading state
    setIsOpen(true)
  }
  const closeCompactView = () => setIsOpen(false)

  return (
    <>
      <Flex
        justify="center"
        align="center"
        marginBottom={2}
        onClick={openCompactView}
        style={{cursor: 'pointer'}}
      >
        {preview}
      </Flex>
      <Flex gap={2} style={{width: '100%'}}>
        <Box flex={1}>
          <Button
            style={{width: '100%'}}
            loading={loading}
            disabled={readOnly}
            mode="ghost"
            text={value ? 'Replace' : 'Browse'}
            title="Select an asset"
            onClick={openCompactView}
          />
        </Box>
        <Box flex={1}>
          <Button
            style={{width: '100%'}}
            disabled={readOnly || !value}
            tone="critical"
            mode="ghost"
            text={'Remove'}
            title="Remove asset"
            onClick={removeValue}
          />
        </Box>
      </Flex>
      {shouldLoad && isOpen && (
        <BynderModalLayout
          isOpen={isOpen}
          onClose={closeCompactView}
          portalConfig={pluginConfig.portalConfig}
          compactViewOptions={compactViewOptions}
          onSuccess={onSuccess}
        />
      )}
    </>
  )
}
