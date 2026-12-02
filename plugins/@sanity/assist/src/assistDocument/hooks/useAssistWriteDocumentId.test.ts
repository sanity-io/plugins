// @vitest-environment jsdom
import {act, renderHook, waitFor} from '@testing-library/react'
import {afterEach, describe, expect, test, vi} from 'vitest'

import {getAssistVariantWriteDocumentId} from '../../helpers/ids'
import {useAssistWriteDocumentId} from './useAssistWriteDocumentId'

vi.mock(import('../../helpers/ids'), async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    getAssistVariantWriteDocumentId: vi.fn(actual.getAssistVariantWriteDocumentId),
  }
})

type Target = Parameters<typeof useAssistWriteDocumentId>[0]

const BASE: Target = {
  documentId: 'foo',
  liveEdit: false,
  releaseId: undefined,
  variantId: undefined,
}
const FRENCH_DRAFT_ID = 'versions.k6ijCgF7N6CeiD62.foo'
const GERMAN_DRAFT_ID = 'versions.dnsd42H6gwI2ArDk.foo'

function setup(initialProps: Target) {
  return renderHook((target: Target) => useAssistWriteDocumentId(target), {initialProps})
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useAssistWriteDocumentId', () => {
  test('returns the release, draft or published id synchronously without a variant', () => {
    expect(setup(BASE).result.current).toBe('drafts.foo')
    expect(setup({...BASE, liveEdit: true}).result.current).toBe('foo')
    expect(setup({...BASE, releaseId: 'rSummer'}).result.current).toBe('versions.rSummer.foo')
  })

  test('returns undefined until the variant version id resolves', async () => {
    const hook = setup({...BASE, variantId: 'french'})

    expect(hook.result.current).toBeUndefined()
    await waitFor(() => expect(hook.result.current).toBe(FRENCH_DRAFT_ID))
  })

  test('never returns the previous variant id after a switch', async () => {
    const hook = setup({...BASE, variantId: 'french'})
    await waitFor(() => expect(hook.result.current).toBe(FRENCH_DRAFT_ID))

    hook.rerender({...BASE, variantId: 'german'})
    expect(hook.result.current).toBeUndefined()
    await waitFor(() => expect(hook.result.current).toBe(GERMAN_DRAFT_ID))

    hook.rerender(BASE)
    expect(hook.result.current).toBe('drafts.foo')
  })

  test('ignores a hash that resolves after the target changed', async () => {
    const {promise: stale, resolve: resolveStale} = Promise.withResolvers<string>()
    vi.mocked(getAssistVariantWriteDocumentId).mockImplementationOnce(() => stale)

    const hook = setup({...BASE, variantId: 'french'})
    hook.rerender({...BASE, variantId: 'german'})
    await waitFor(() => expect(hook.result.current).toBe(GERMAN_DRAFT_ID))

    await act(async () => resolveStale(FRENCH_DRAFT_ID))
    expect(hook.result.current).toBe(GERMAN_DRAFT_ID)
  })

  test('stays undefined when the variant version id cannot be created', async () => {
    const error = new Error('Not a valid variant ID')
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    vi.mocked(getAssistVariantWriteDocumentId).mockImplementationOnce(() => Promise.reject(error))

    const hook = setup({...BASE, variantId: 'not valid'})

    await waitFor(() => expect(consoleError).toHaveBeenCalledWith(expect.any(String), error))
    expect(hook.result.current).toBeUndefined()
  })
})
