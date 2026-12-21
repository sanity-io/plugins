import type {AdditionalInfo, CompactViewProps} from '@bynder/compact-view'
import {type ArraySchemaType, insert, PatchEvent, type SchemaType, setIfMissing} from 'sanity'

import type {BynderConfig} from '../components/BynderInput'
import type {BynderAssetOptions, BynderAssetValue} from '../schema/bynder.asset'

export function isType(schemaType: SchemaType, name: string): boolean {
  if (schemaType.name === name) {
    return true
  }
  if (schemaType.type) {
    return isType(schemaType.type, name)
  }
  return false
}

function collectMaxFromValidationFn(fn: (rule: unknown) => unknown): number | undefined {
  let minMax: number | undefined
  const proxy: unknown = new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === 'max' || prop === 'length') {
          return (limit: unknown) => {
            if (typeof limit === 'number') {
              minMax = minMax === undefined ? limit : Math.min(minMax, limit)
            }
            return proxy
          }
        }
        return () => proxy
      },
    },
  )
  try {
    fn(proxy)
  } catch {
    // Context-aware validation functions that access `context` may throw when
    // evaluated without a document context; ignore them, matching Sanity's
    // `resolveDeferredRules` fallback.
  }
  return minMax
}

/**
 * Reads the strictest static numeric `max` validation constraint from a Sanity
 * array schema type. Inspects compiled `Rule._rules` instances (matching
 * Sanity's internal `getValidationRule`) and falls back to evaluating deferred
 * validation functions without a document context.
 */
export function getArrayMaxLength(schemaType: ArraySchemaType): number | undefined {
  const {validation} = schemaType
  if (!validation) {
    return undefined
  }
  let minMax: number | undefined
  const recordMax = (limit: number | undefined) => {
    if (limit !== undefined) {
      minMax = minMax === undefined ? limit : Math.min(minMax, limit)
    }
  }

  const rules: unknown[] = Array.isArray(validation) ? validation : [validation]
  for (const rule of rules) {
    if (typeof rule === 'function') {
      // oxlint-disable-next-line no-unsafe-type-assertion
      recordMax(collectMaxFromValidationFn(rule as (r: unknown) => unknown))
      continue
    }
    if (typeof rule !== 'object' || rule === null || !('_rules' in rule)) {
      continue
    }
    const specs: unknown = rule._rules
    if (!Array.isArray(specs)) {
      continue
    }
    for (const spec of specs) {
      if (
        typeof spec === 'object' &&
        spec !== null &&
        'flag' in spec &&
        (spec.flag === 'max' || spec.flag === 'length') &&
        'constraint' in spec &&
        typeof spec.constraint === 'number'
      ) {
        recordMax(spec.constraint)
      }
    }
  }
  return minMax
}

export function mergeCompactViewOptions(
  pluginConfig: BynderConfig,
  fieldOptions?: BynderAssetOptions,
): Omit<CompactViewProps, 'onSuccess'> {
  return {
    ...pluginConfig.compactViewOptions,
    ...(fieldOptions?.assetTypes && {
      // oxlint-disable-next-line no-unsafe-type-assertion
      assetTypes: fieldOptions.assetTypes.map((t) => t.toUpperCase()) as (
        | 'IMAGE'
        | 'VIDEO'
        | 'AUDIO'
      )[],
    }),
    ...(fieldOptions?.assetFilter && {assetFilter: fieldOptions.assetFilter}),
  }
}

const getPreviewUrl = (asset: Record<string, any>, addInfo: Record<string, any>) => {
  switch (asset['type']) {
    case 'VIDEO':
      return asset['previewUrls']?.[0]
    default:
      return (
        addInfo?.['selectedFile']?.url ??
        asset['files']?.['webImage']?.url ??
        asset['webImage']?.url
      )
  }
}

const getVideoUrl = (asset: Record<string, any>) => {
  if (asset['type'] === 'VIDEO') {
    // if original asset is available (public videos only) use that if not fall back to the preview url
    return asset['files']?.original?.url ?? asset['previewUrls']?.[0]
  }
  return null
}

const getAspectRatio = (dimensions: {width: number; height: number}): number =>
  dimensions.height / dimensions.width

const getVideoAspectRatio = (previewImageUrl: string): Promise<number> =>
  new Promise((resolve, reject) => {
    const img = new Image()

    // oxlint-disable-next-line prefer-add-event-listener
    img.onload = () => {
      resolve(
        getAspectRatio({
          width: img.width,
          height: img.height,
        }),
      )
    }
    // oxlint-disable-next-line prefer-add-event-listener
    img.onerror = (err) => reject(err)

    img.src = previewImageUrl
  })

interface BuildAssetOptions {
  schemaTypeName: string
  key?: string
  persistRawFields: boolean
}

function buildBynderAssetValue(
  rawAsset: unknown,
  addInfo: AdditionalInfo,
  options: BuildAssetOptions,
): BynderAssetValue {
  // oxlint-disable-next-line no-unsafe-type-assertion
  const asset = rawAsset as Record<string, any>
  const webImage = asset['files']?.['webImage']

  const aspectRatio = webImage
    ? getAspectRatio({
        width: webImage.width,
        height: webImage.height,
      })
    : undefined

  return {
    // When `persistRawFields` is true (the default), spread the full raw Bynder
    // asset payload first; explicit fields below then override with the
    // canonical, computed, or mapped values declared in the schema.
    ...(options.persistRawFields ? asset : {}),

    _key: options.key,
    // oxlint-disable-next-line no-unsafe-type-assertion
    _type: options.schemaTypeName as BynderAssetValue['_type'],

    id: asset['id'],
    name: asset['name'],
    databaseId: asset['databaseId'],
    type: asset['type'],
    description: asset['description'],
    previewUrl: getPreviewUrl(asset, addInfo),
    previewImg: webImage?.url,
    datUrl: asset['files']?.['transformBaseUrl']?.url,
    videoUrl: getVideoUrl(asset),
    aspectRatio,
    selectedUrl: addInfo?.selectedFile?.url,
    width: webImage?.width,
    height: webImage?.height,
  }
}

export async function resolveBynderAssetValue(
  rawAsset: unknown,
  addInfo: AdditionalInfo,
  options: BuildAssetOptions,
): Promise<BynderAssetValue> {
  const mediaData = buildBynderAssetValue(rawAsset, addInfo, options)

  if (mediaData.type === 'VIDEO') {
    try {
      const ratio = await getVideoAspectRatio(mediaData.previewImg ?? '')
      return {...mediaData, aspectRatio: ratio}
    } catch (err) {
      // video aspect ratio couldn't be set, but should still set the rest of the data
      console.error('Error setting video aspect ratio:', err)
      return mediaData
    }
  }

  return mediaData
}

export async function createBynderArrayPatch(
  assets: unknown[],
  addInfo: AdditionalInfo,
  options: {
    schemaTypeName: string
    createKey: () => string | undefined
    persistRawFields: boolean
  },
): Promise<PatchEvent | null> {
  if (assets.length === 0) {
    return null
  }

  const items = await Promise.all(
    assets.map((rawAsset) =>
      resolveBynderAssetValue(rawAsset, addInfo, {
        schemaTypeName: options.schemaTypeName,
        key: options.createKey(),
        persistRawFields: options.persistRawFields,
      }),
    ),
  )

  return PatchEvent.from([setIfMissing([]), insert(items, 'after', [-1])])
}
