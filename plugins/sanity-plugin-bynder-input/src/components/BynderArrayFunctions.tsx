import type {AdditionalInfo} from '@bynder/compact-view'
import {Box, Button, Flex} from '@sanity/ui'
import {type ComponentType, lazy, useContext, useState, useTransition} from 'react'
import type {ArrayInputFunctionsProps, ArraySchemaType, ObjectItem} from 'sanity'
import {ArrayValidationContext} from 'sanity/_singletons'

import {bynderAssetSchema, type BynderAssetOptions} from '../schema/bynder.asset'
import {
  createBynderArrayPatch,
  getArrayMaxLength,
  isType,
  mergeCompactViewOptions,
} from '../utils/asset'
import type {BynderConfig} from './BynderInput'

const BynderModalLayout = lazy(() => import('./BynderModalLayout'))

export interface BynderArrayFunctionsProps extends ArrayInputFunctionsProps<
  ObjectItem,
  ArraySchemaType
> {
  pluginConfig: BynderConfig
  Functions: ComponentType<ArrayInputFunctionsProps<ObjectItem, ArraySchemaType>>
}

export function BynderArrayFunctions(props: BynderArrayFunctionsProps): React.JSX.Element {
  const {Functions, pluginConfig, ...functionsProps} = props
  const {onValueCreate, onChange, readOnly, schemaType, value} = props
  const [isOpen, setIsOpen] = useState(false)
  const [loading, startTransition] = useTransition()
  const [shouldLoad, setShouldLoad] = useState(false)
  const arrayValidation = useContext(ArrayValidationContext)

  const bynderType = schemaType.of.find((t) => isType(t, bynderAssetSchema.name))
  const addDisabled = schemaType.options?.disableActions?.includes('add') ?? false
  const maxLength = getArrayMaxLength(schemaType)
  const remainingSlots =
    maxLength === undefined ? undefined : Math.max(0, maxLength - (value?.length ?? 0))

  // oxlint-disable-next-line no-unsafe-type-assertion
  const memberOptions = bynderType?.options as BynderAssetOptions | undefined
  const arrayOptions: BynderAssetOptions | undefined = schemaType.options

  const mergedFieldOptions: BynderAssetOptions = {
    ...(arrayOptions?.assetTypes && {assetTypes: arrayOptions.assetTypes}),
    ...(memberOptions?.assetTypes && {assetTypes: memberOptions.assetTypes}),
    ...(arrayOptions?.assetFilter && {assetFilter: arrayOptions.assetFilter}),
    ...(memberOptions?.assetFilter && {assetFilter: memberOptions.assetFilter}),
  }

  const compactViewOptions = mergeCompactViewOptions(pluginConfig, mergedFieldOptions)
  const persistRawFields =
    memberOptions?.persistRawFields ??
    arrayOptions?.persistRawFields ??
    pluginConfig.persistRawFields ??
    true

  const openCompactView = () => {
    startTransition(() => setShouldLoad(true))
    setIsOpen(true)
  }

  const closeCompactView = () => setIsOpen(false)

  const onSuccess = (assets: unknown[], addInfo: AdditionalInfo) => {
    const selectedAssets = remainingSlots === undefined ? assets : assets.slice(0, remainingSlots)
    if (!bynderType || selectedAssets.length === 0) {
      setIsOpen(false)
      return
    }

    const applyAssets = async () => {
      const patch = await createBynderArrayPatch(selectedAssets, addInfo, {
        schemaTypeName: bynderType.name,
        createKey: () => {
          // oxlint-disable-next-line no-unsafe-type-assertion
          const baseValue = onValueCreate(bynderType as any) as {_key?: string}
          return baseValue._key
        },
        persistRawFields,
      })
      if (patch) {
        onChange(patch)
      }
      setIsOpen(false)
    }
    void applyAssets()
  }

  if (!bynderType || addDisabled) {
    return <Functions {...functionsProps} />
  }

  const maxReached = (arrayValidation?.maxReached ?? false) || remainingSlots === 0

  return (
    <Flex gap={2} flex={1}>
      <Box flex={1}>
        <Functions {...functionsProps} />
      </Box>
      <Box flex={1}>
        <Button
          style={{width: '100%'}}
          loading={loading}
          disabled={readOnly || maxReached}
          mode="ghost"
          text="Add from Bynder"
          title={
            maxReached
              ? (arrayValidation?.maxReachedReason ?? 'Maximum reached')
              : 'Select multiple assets from Bynder'
          }
          onClick={openCompactView}
        />
      </Box>
      {shouldLoad && isOpen && (
        <BynderModalLayout
          isOpen={isOpen}
          onClose={closeCompactView}
          portalConfig={pluginConfig.portalConfig}
          compactViewOptions={compactViewOptions}
          onSuccess={onSuccess}
          mode="MultiSelect"
        />
      )}
    </Flex>
  )
}
