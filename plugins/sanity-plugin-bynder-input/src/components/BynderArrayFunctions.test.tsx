// @vitest-environment jsdom
import type {AdditionalInfo, CompactViewProps} from '@bynder/compact-view'
import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import {act} from 'react'
// @ts-expect-error -- @types/react-dom is not a direct devDependency of this package
import {createRoot} from 'react-dom/client'
import type {PatchEvent} from 'sanity'
import {ArrayValidationContext} from 'sanity/_singletons'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'

import {
  createBynderArrayPatch,
  getArrayMaxLength,
  mergeCompactViewOptions,
  resolveBynderAssetValue,
} from '../utils/asset'
import {BynderArrayFunctions, type BynderArrayFunctionsProps} from './BynderArrayFunctions'
import type {BynderConfig} from './BynderInput'

let capturedModalProps: {
  isOpen: boolean
  onClose: () => void
  compactViewOptions: CompactViewProps
  onSuccess: (assets: unknown[], addInfo: AdditionalInfo) => void
  mode?: CompactViewProps['mode']
} | null = null

vi.mock('./BynderModalLayout', () => ({
  default: (props: NonNullable<typeof capturedModalProps>) => {
    capturedModalProps = props
    return <div data-testid="bynder-modal" data-mode={props.mode} />
  },
}))

const theme = buildTheme()

const openValidation = {maxReached: false, maxReachedReason: undefined}
const maxedValidation = {maxReached: true, maxReachedReason: 'Maximum reached'}

const basePluginConfig: BynderConfig = {
  portalConfig: {url: 'https://example.getbynder.com/'},
  compactViewOptions: {language: 'en_US'},
}

function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null) {
    throw new Error('Expected object record')
  }
  return Object.fromEntries(Object.entries(value))
}

function makeRawAsset(id: string, name: string, extra: Record<string, unknown> = {}) {
  return {
    id,
    name,
    databaseId: `db-${id}`,
    type: 'IMAGE',
    description: `Description for ${name}`,
    files: {
      webImage: {
        url: `https://cdn.bynder.com/${id}/web.jpg`,
        width: 800,
        height: 400,
      },
      transformBaseUrl: {
        url: `https://cdn.bynder.com/${id}/transform`,
      },
    },
    rawCustomField: `raw-${id}`,
    ...extra,
  }
}

function CustomArrayFunctions() {
  return <div>Custom array actions</div>
}

describe('Bynder multi-select array insertion', () => {
  it('appends multiple assets in selection order without replacing existing items', async () => {
    let keyCounter = 0
    const patchEvent = await createBynderArrayPatch(
      [makeRawAsset('a', 'First'), makeRawAsset('b', 'Second'), makeRawAsset('c', 'Third')],
      {},
      {
        schemaTypeName: 'bynder.asset',
        createKey: () => `key-${++keyCounter}`,
        persistRawFields: true,
      },
    )

    expect(patchEvent).not.toBeNull()
    expect(patchEvent!.patches).toHaveLength(2)

    expect(patchEvent!.patches[0]).toMatchObject({
      type: 'setIfMissing',
      path: [],
      value: [],
    })

    const insertPatch = patchEvent!.patches[1]
    if (!insertPatch || insertPatch.type !== 'insert') {
      throw new Error('Expected insert patch')
    }
    expect(insertPatch.position).toBe('after')
    expect(insertPatch.path).toEqual([-1])
    expect(insertPatch.items.map((item) => asRecord(item)['id'])).toEqual(['a', 'b', 'c'])
    expect(insertPatch.items.map((item) => asRecord(item)['_key'])).toEqual([
      'key-1',
      'key-2',
      'key-3',
    ])
    expect(insertPatch.items.every((item) => asRecord(item)['_type'] === 'bynder.asset')).toBe(true)

    const firstItem = asRecord(insertPatch.items[0])
    expect(firstItem['previewUrl']).toBe('https://cdn.bynder.com/a/web.jpg')
    expect(firstItem['aspectRatio']).toBe(0.5)
    expect(firstItem['rawCustomField']).toBe('raw-a')
  })

  it('returns null for an empty selection', async () => {
    const patchEvent = await createBynderArrayPatch(
      [],
      {},
      {
        schemaTypeName: 'bynder.asset',
        createKey: () => 'key-1',
        persistRawFields: true,
      },
    )

    expect(patchEvent).toBeNull()
  })

  it('respects persistRawFields: false by omitting raw Bynder fields', async () => {
    const patchEvent = await createBynderArrayPatch(
      [makeRawAsset('x', 'Clean')],
      {},
      {
        schemaTypeName: 'bynder.asset',
        createKey: () => 'key-1',
        persistRawFields: false,
      },
    )

    const insertPatch = patchEvent?.patches[1]
    if (!insertPatch || insertPatch.type !== 'insert') {
      throw new Error('Expected insert patch')
    }
    const inserted = asRecord(insertPatch.items[0])
    expect(inserted['id']).toBe('x')
    expect(inserted['name']).toBe('Clean')
    expect(inserted['rawCustomField']).toBeUndefined()
  })

  it('merges assetFilter and assetTypes into Compact View options', () => {
    const assetFilter = {
      tagNames_in: ['gallery'],
      collectionId: 'col-123',
      showToolbar: true,
    }
    const options = mergeCompactViewOptions(basePluginConfig, {
      assetTypes: ['image', 'video'],
      assetFilter,
    })

    expect(options.language).toBe('en_US')
    expect(options.assetFilter).toEqual(assetFilter)
    expect(options.assetTypes).toEqual(['IMAGE', 'VIDEO'])
  })

  it('preserves single-asset selectedFile URL behavior', async () => {
    const single = await resolveBynderAssetValue(
      makeRawAsset('single-1', 'Single'),
      {
        selectedFile: {
          url: 'https://cdn.bynder.com/single-1/selected.jpg',
          width: 800,
          height: 400,
        },
      },
      {
        schemaTypeName: 'bynder.asset',
        key: 'existing-key',
        persistRawFields: true,
      },
    )

    expect(single._key).toBe('existing-key')
    expect(single.id).toBe('single-1')
    expect(single.selectedUrl).toBe('https://cdn.bynder.com/single-1/selected.jpg')
    expect(single.previewUrl).toBe('https://cdn.bynder.com/single-1/selected.jpg')
  })
})

describe('BynderArrayFunctions', () => {
  let container: HTMLDivElement
  let root: ReturnType<typeof createRoot>

  beforeEach(() => {
    Reflect.set(globalThis, 'IS_REACT_ACT_ENVIRONMENT', true)
    capturedModalProps = null
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(async () => {
    await act(async () => {
      root.unmount()
    })
    container.remove()
  })

  function makeProps(
    overrides: {
      arrayOptions?: Record<string, unknown>
      memberOptions?: Record<string, unknown>
      validation?: unknown
      onChange?: ReturnType<typeof vi.fn<(event: PatchEvent) => void>>
    } = {},
  ) {
    let keyCounter = 0
    const onChange = overrides.onChange ?? vi.fn<(event: PatchEvent) => void>()
    const onValueCreate = vi.fn((type: {name: string}) => ({
      _type: type.name,
      _key: `key-${++keyCounter}`,
    }))
    const schemaType = {
      name: 'gallery',
      type: {name: 'array'},
      options: overrides.arrayOptions,
      validation: overrides.validation,
      of: [
        {
          name: 'bynder.asset',
          type: {name: 'object'},
          options: overrides.memberOptions,
        },
      ],
    }
    const props: BynderArrayFunctionsProps = {
      // oxlint-disable-next-line no-unsafe-type-assertion
      schemaType: schemaType as any,
      value: [],
      path: [],
      onChange,
      onValueCreate,
      onItemAppend: vi.fn(),
      onItemPrepend: vi.fn(),
      readOnly: false,
      pluginConfig: basePluginConfig,
      Functions: CustomArrayFunctions,
    }
    return {props, onChange}
  }

  async function renderWithTheme(props: BynderArrayFunctionsProps, maxReached = false) {
    await act(async () => {
      root.render(
        <ThemeProvider theme={theme}>
          <ArrayValidationContext.Provider value={maxReached ? maxedValidation : openValidation}>
            <BynderArrayFunctions {...props} />
          </ArrayValidationContext.Provider>
        </ThemeProvider>,
      )
    })
  }

  function findButton(text: string): HTMLButtonElement | undefined {
    return Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes(text),
    )
  }

  it('renders the custom array functions alongside the Add from Bynder action', async () => {
    const {props} = makeProps()
    await renderWithTheme(props)

    expect(container.textContent).toContain('Custom array actions')
    expect(findButton('Add from Bynder')).toBeDefined()
  })

  it('hides the Add from Bynder action when the array disables add, keeping custom functions', async () => {
    const {props} = makeProps({arrayOptions: {disableActions: ['add']}})
    await renderWithTheme(props)

    expect(container.textContent).toContain('Custom array actions')
    expect(findButton('Add from Bynder')).toBeUndefined()
  })

  it('disables the Add from Bynder action when the array reached its maximum', async () => {
    const {props} = makeProps()
    await renderWithTheme(props, true)

    expect(findButton('Add from Bynder')?.disabled).toBe(true)
  })

  it('opens Compact View in MultiSelect mode and appends the selection without replacing existing items', async () => {
    const {props, onChange} = makeProps()
    await renderWithTheme({
      ...props,
      // oxlint-disable-next-line no-unsafe-type-assertion
      value: [{_key: 'existing-1', _type: 'bynder.asset', id: 'existing'}] as any,
    })

    await act(async () => {
      findButton('Add from Bynder')!.click()
    })

    expect(capturedModalProps?.mode).toBe('MultiSelect')

    await act(async () => {
      capturedModalProps!.onSuccess([makeRawAsset('a', 'First'), makeRawAsset('b', 'Second')], {})
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    expect(onChange).toHaveBeenCalledTimes(1)
    const patches = onChange.mock.calls[0]?.[0]?.patches ?? []
    expect(patches[0]).toMatchObject({type: 'setIfMissing', path: [], value: []})
    const insertPatch = patches[1]
    if (!insertPatch || insertPatch.type !== 'insert') {
      throw new Error('Expected insert patch')
    }
    expect(insertPatch.path).toEqual([-1])
    expect(insertPatch.items.map((item) => asRecord(item)['id'])).toEqual(['a', 'b'])
  })

  it('trims multi-select insertions to remaining slots when the array has a max validation rule', async () => {
    const {props, onChange} = makeProps({
      validation: [{_rules: [{flag: 'max', constraint: 3}]}],
    })
    expect(getArrayMaxLength(props.schemaType)).toBe(3)

    await renderWithTheme({
      ...props,
      // oxlint-disable-next-line no-unsafe-type-assertion
      value: [{_key: 'existing-1', _type: 'bynder.asset', id: 'existing'}] as any,
    })

    await act(async () => {
      findButton('Add from Bynder')!.click()
    })

    await act(async () => {
      capturedModalProps!.onSuccess(
        [
          makeRawAsset('a', 'First'),
          makeRawAsset('b', 'Second'),
          makeRawAsset('c', 'Third'),
          makeRawAsset('d', 'Fourth'),
        ],
        {},
      )
      await new Promise((resolve) => setTimeout(resolve, 0))
    })

    expect(onChange).toHaveBeenCalledTimes(1)
    const patches = onChange.mock.calls[0]?.[0]?.patches ?? []
    const insertPatch = patches[1]
    if (!insertPatch || insertPatch.type !== 'insert') {
      throw new Error('Expected insert patch')
    }
    expect(insertPatch.items.map((item) => asRecord(item)['id'])).toEqual(['a', 'b'])
  })

  it('disables the Add from Bynder action when existing items already meet the max validation rule', async () => {
    const {props} = makeProps({
      validation: [{_rules: [{flag: 'max', constraint: 2}]}],
    })
    await renderWithTheme({
      ...props,
      value: [
        {_key: 'k1', _type: 'bynder.asset'},
        {_key: 'k2', _type: 'bynder.asset'},
      ],
    })

    expect(findButton('Add from Bynder')?.disabled).toBe(true)
  })

  it('picks the strictest max across multiple rules and deferred validation functions', () => {
    const {props: multiProps} = makeProps({
      validation: [
        {_rules: [{flag: 'max', constraint: 5}]},
        {_rules: [{flag: 'length', constraint: 2}]},
      ],
    })
    expect(getArrayMaxLength(multiProps.schemaType)).toBe(2)

    const {props: fnProps} = makeProps({
      validation: (Rule: {
        required: () => {max: (n: number) => {length: (n: number) => unknown}}
      }) => Rule.required().max(4).length(3),
    })
    expect(getArrayMaxLength(fnProps.schemaType)).toBe(3)

    const {props: ctxProps} = makeProps({
      validation: (_Rule: unknown, context: {document: {limit: number}}) => context.document.limit,
    })
    expect(getArrayMaxLength(ctxProps.schemaType)).toBeUndefined()
  })
})
