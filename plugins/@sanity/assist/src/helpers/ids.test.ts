import {describe, expect, test} from 'vitest'

import {
  assistDocumentId,
  assistTasksStatusId,
  getAssistVariantWriteDocumentId,
  getAssistWriteDocumentId,
  getAssistWriteScopeId,
} from './ids'

describe('ids', () => {
  test('assistDocumentId should replace illegal id chars with _', () => {
    const testCases = [
      {schemaType: 'test', assistId: 'sanity.assist.schemaType.test'},
      {schemaType: 'test-type', assistId: 'sanity.assist.schemaType.test-type'},
      {schemaType: 'test/type', assistId: 'sanity.assist.schemaType.test_type'},
      {schemaType: '%broken©™£€∞', assistId: 'sanity.assist.schemaType._broken_____'},
    ]
    const outputs = testCases.map((testCase) => assistDocumentId(testCase.schemaType))
    const expected = testCases.map((testCase) => testCase.assistId)
    expect(outputs).toEqual(expected)
  })

  test.each([
    {documentId: 'foo', assistId: 'sanity.assist.status.foo'},
    {documentId: 'drafts.foo', assistId: 'sanity.assist.status.foo'},
    {documentId: 'versions.r12332.foo', assistId: 'sanity.assist.status.r12332.foo'},
  ])(
    "assistTasksStatusId should return the documentId with 'sanity.assist.status' prefix for $documentId",
    ({documentId, assistId}) => {
      expect(assistTasksStatusId(documentId)).toEqual(assistId)
    },
  )
})

describe('getAssistWriteDocumentId', () => {
  test('targets drafts.* for published or draft ids on non-live-edit types', () => {
    expect(getAssistWriteDocumentId('article-1')).toBe('drafts.article-1')
    expect(getAssistWriteDocumentId('drafts.article-1')).toBe('drafts.article-1')
  })

  test('targets published for live-edit types', () => {
    expect(getAssistWriteDocumentId('article-1', {liveEdit: true})).toBe('article-1')
    expect(getAssistWriteDocumentId('drafts.article-1', {liveEdit: true})).toBe('article-1')
  })

  test('keeps release version ids and builds them from a release id', () => {
    expect(getAssistWriteDocumentId('versions.rSummer.article-1')).toBe(
      'versions.rSummer.article-1',
    )
    expect(getAssistWriteDocumentId('article-1', {releaseId: 'rSummer'})).toBe(
      'versions.rSummer.article-1',
    )
  })

  test('a selected release wins over the prefix the input id carries', () => {
    expect(getAssistWriteDocumentId('versions.rOld.article-1', {releaseId: 'rSummer'})).toBe(
      'versions.rSummer.article-1',
    )
    expect(getAssistWriteDocumentId('drafts.article-1', {releaseId: 'rSummer'})).toBe(
      'versions.rSummer.article-1',
    )
    expect(getAssistWriteDocumentId('article-1', {releaseId: 'rSummer', liveEdit: true})).toBe(
      'versions.rSummer.article-1',
    )
  })

  test('keeps variant version ids', () => {
    expect(getAssistWriteDocumentId('versions.k6ijCgF7N6CeiD62.foo')).toBe(
      'versions.k6ijCgF7N6CeiD62.foo',
    )
  })
})

describe('getAssistVariantWriteDocumentId', () => {
  test('targets the drafts variant for non-live-edit types', async () => {
    await expect(
      getAssistVariantWriteDocumentId({documentId: 'foo', variantId: 'french'}),
    ).resolves.toBe('versions.k6ijCgF7N6CeiD62.foo')
  })

  test('targets the published variant for live-edit types', async () => {
    await expect(
      getAssistVariantWriteDocumentId({documentId: 'foo', variantId: 'french', liveEdit: true}),
    ).resolves.toBe('versions.DSLmihOUubL6ePkL.foo')
  })

  test('reduces draft and version ids, and accepts variant definition ids', async () => {
    await expect(
      getAssistVariantWriteDocumentId({documentId: 'drafts.foo', variantId: '_.variants.french'}),
    ).resolves.toBe('versions.k6ijCgF7N6CeiD62.foo')
    await expect(
      getAssistVariantWriteDocumentId({
        documentId: 'versions.rOld.foo',
        variantId: 'french',
        liveEdit: true,
      }),
    ).resolves.toBe('versions.DSLmihOUubL6ePkL.foo')
  })

  test('a selected release wins over the live-edit and drafts bundles', async () => {
    const releaseVariantId = 'versions.6iIgedWknr32tfCc.foo'
    await expect(
      getAssistVariantWriteDocumentId({
        documentId: 'foo',
        variantId: 'french',
        releaseId: 'rSummer',
      }),
    ).resolves.toBe(releaseVariantId)
    await expect(
      getAssistVariantWriteDocumentId({
        documentId: 'foo',
        variantId: 'french',
        releaseId: 'rSummer',
        liveEdit: true,
      }),
    ).resolves.toBe(releaseVariantId)
  })

  test('matches the ids Content Lake assigns to variant documents', async () => {
    // From the test studio dataset: the drafts and published `assist-test` variants of one document
    const documentId = 'assist-variants-published-variant'
    await expect(
      getAssistVariantWriteDocumentId({documentId, variantId: 'assist-test'}),
    ).resolves.toBe('versions.hM3zWXZA25NzhcrD.assist-variants-published-variant')
    await expect(
      getAssistVariantWriteDocumentId({documentId, variantId: 'assist-test', liveEdit: true}),
    ).resolves.toBe('versions.FGYUpAyL4tWuEwTZ.assist-variants-published-variant')
  })

  test('rejects variants of system documents', async () => {
    await expect(
      getAssistVariantWriteDocumentId({documentId: '_.variants.french', variantId: 'french'}),
    ).rejects.toThrow()
  })
})

describe('getAssistWriteScopeId', () => {
  test.each([
    {documentId: undefined, scopeId: undefined},
    {documentId: 'foo', scopeId: undefined},
    {documentId: 'drafts.foo', scopeId: undefined},
    {documentId: 'versions.rSummer.foo', scopeId: 'rSummer'},
    {documentId: 'versions.k6ijCgF7N6CeiD62.foo', scopeId: 'k6ijCgF7N6CeiD62'},
  ])('returns $scopeId for $documentId', ({documentId, scopeId}) => {
    expect(getAssistWriteScopeId(documentId)).toBe(scopeId)
  })
})
