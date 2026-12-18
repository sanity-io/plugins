import type {SanityDocument} from 'sanity'
import {describe, expect, test} from 'vitest'

import {isDocAssistable} from './RequestRunInstructionProvider'

function doc(id: string): SanityDocument {
  return {_id: id, _type: 'article', _rev: '1', _createdAt: '', _updatedAt: ''}
}

function editState({
  draft = null,
  published = null,
  version = null,
}: {
  draft?: SanityDocument | null
  published?: SanityDocument | null
  version?: SanityDocument | null
}) {
  return {draft, published, version}
}

describe('isDocAssistable', () => {
  test('is false after publish when only published values exist (virtual draft)', () => {
    expect(isDocAssistable('drafts.article-1', editState({published: doc('article-1')}))).toBe(
      false,
    )
  })

  test('is true when a real draft snapshot exists', () => {
    expect(
      isDocAssistable(
        'drafts.article-1',
        editState({published: doc('article-1'), draft: doc('drafts.article-1')}),
      ),
    ).toBe(true)
  })

  test('is true for a draft-only unpublished document', () => {
    expect(isDocAssistable('drafts.article-1', editState({draft: doc('drafts.article-1')}))).toBe(
      true,
    )
  })

  test('is false when neither draft nor published exists', () => {
    expect(isDocAssistable('drafts.article-1', editState({}))).toBe(false)
  })

  test('uses published for live-edit types', () => {
    expect(isDocAssistable('article-1', editState({published: doc('article-1')}))).toBe(true)
    expect(isDocAssistable('article-1', editState({draft: doc('drafts.article-1')}))).toBe(false)
  })

  test('uses the release or variant version', () => {
    expect(
      isDocAssistable(
        'versions.rSummer.article-1',
        editState({draft: doc('drafts.article-1'), version: doc('versions.rSummer.article-1')}),
      ),
    ).toBe(true)
    expect(
      isDocAssistable(
        'versions.k6ijCgF7N6CeiD62.article-1',
        editState({version: doc('versions.k6ijCgF7N6CeiD62.article-1')}),
      ),
    ).toBe(true)
    expect(
      isDocAssistable(
        'versions.k6ijCgF7N6CeiD62.article-1',
        editState({draft: doc('drafts.article-1'), published: doc('article-1')}),
      ),
    ).toBe(false)
  })

  test('is false while the write target is unresolved', () => {
    expect(isDocAssistable(undefined, editState({draft: doc('drafts.article-1')}))).toBe(false)
    expect(isDocAssistable('drafts.article-1', null)).toBe(false)
  })
})
