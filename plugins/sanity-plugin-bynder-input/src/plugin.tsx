import type {ComponentType} from 'react'
import {
  type ArrayInputFunctionsProps,
  type ArraySchemaType,
  ArrayOfObjectsFunctions,
  definePlugin,
  isArrayOfObjectsInputProps,
  isObjectInputProps,
  type ObjectItem,
  type Plugin,
} from 'sanity'

import {BynderArrayFunctions} from './components/BynderArrayFunctions'
import {BynderInput, type BynderConfig} from './components/BynderInput'
import {bynderAssetSchema, type BynderAssetValue} from './schema/bynder.asset'
import {isType} from './utils/asset'

type ArrayFunctions = ComponentType<ArrayInputFunctionsProps<ObjectItem, ArraySchemaType>>

export const bynderInputPlugin: Plugin<Partial<BynderConfig>> = definePlugin(
  (config: Partial<BynderConfig>) => {
    const reqConfig: BynderConfig = {
      portalConfig: {
        url: '',
        ...config?.portalConfig,
      },
      compactViewOptions: {
        language: 'en_US',
        ...config?.compactViewOptions,
      },
      persistRawFields: config?.persistRawFields,
    }

    const wrappedArrayFunctions = new WeakMap<ArrayFunctions, ArrayFunctions>()
    function withBynderArrayFunctions(Functions: ArrayFunctions): ArrayFunctions {
      const cached = wrappedArrayFunctions.get(Functions)
      if (cached) {
        return cached
      }
      const Wrapped: ArrayFunctions = (props) => (
        <BynderArrayFunctions {...props} Functions={Functions} pluginConfig={reqConfig} />
      )
      wrappedArrayFunctions.set(Functions, Wrapped)
      return Wrapped
    }

    return {
      name: 'bynder-assets',
      schema: {
        types: [bynderAssetSchema],
      },
      form: {
        components: {
          input: (props) => {
            if (isObjectInputProps(props) && isType(props.schemaType, bynderAssetSchema.name)) {
              return (
                // @ts-expect-error - TODO: fix this
                <BynderInput
                  {...props}
                  // oxlint-disable-next-line no-unsafe-type-assertion
                  value={props.value as BynderAssetValue}
                  pluginConfig={reqConfig}
                />
              )
            }
            if (
              isArrayOfObjectsInputProps(props) &&
              props.schemaType.of.some((t) => isType(t, bynderAssetSchema.name))
            ) {
              return props.renderDefault({
                ...props,
                arrayFunctions: withBynderArrayFunctions(
                  props.arrayFunctions ?? ArrayOfObjectsFunctions,
                ),
              })
            }
            return props.renderDefault(props)
          },
        },
      },
    }
  },
)
