import {defineSchema, EditorProvider, useEditor} from '@portabletext/editor'
import {act, render} from '@testing-library/react'
import React from 'react'
import type {PortableTextBlock} from 'sanity'
import {beforeEach, describe, expect, it, vi} from 'vitest'

import {blockquoteRule} from './inputRules'
import {MarkdownInputRules, type MarkdownInputRulesProps} from './markdownInputRules'
import {wellKnownInputRules} from './presets'
import type {PickerInsertEvent} from './types'

// The component reads the host array's members off the Studio schema (the
// arrayTypeName fallback path — the member-schema context stays at its null
// default) and the member-items context for open-on-insert; both modules are
// mocked, mirroring blockInsertPicker.test.tsx.
vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy', () => ({
  useFormCallbacks: () => ({
    onPathOpen: () => {},
    onSetPathCollapsed: () => {},
  }),
  useResolveInitialValueForType: () => async () => undefined,
}))

vi.mock('sanity', () => ({
  useSchema: () => ({
    get: (name: string) => {
      if (name === 'testContent') {
        return {
          jsonType: 'array',
          of: [
            {jsonType: 'object', name: 'block'},
            {jsonType: 'object', name: 'callout'},
          ],
        }
      }
      if (name === 'aliasedContent') {
        return {
          jsonType: 'array',
          of: [
            {jsonType: 'object', name: 'block'},
            // A code-input member under another name: resolves to `code`.
            {jsonType: 'object', name: 'snippet', type: {name: 'code'}},
          ],
        }
      }
      return undefined
    },
  }),
}))

vi.mock('sanity/_singletons', async () => {
  const {createContext} = await import('react')
  return {
    PortableTextMemberItemsContext: createContext([]),
    PortableTextMemberSchemaTypesContext: createContext(null),
  }
})

// Observability for the openOnInsert seam (see blockInsertPicker.test.tsx).
const openBlockSpy = vi.hoisted(() => {
  const calls: string[] = []
  return {calls, record: (key: string) => calls.push(key)}
})

vi.mock('./openBlockOnInsert', () => ({
  useOpenBlockOnInsert: () => openBlockSpy.record,
}))

const schemaDefinition = defineSchema({
  annotations: [],
  blockObjects: [
    {name: 'callout'},
    {fields: [{name: 'language', type: 'string'}], name: 'snippet'},
  ],
  decorators: [],
  inlineObjects: [],
  lists: [],
  styles: [{name: 'normal'}],
})

const rules = [
  blockquoteRule({
    blockType: 'callout',
    createValue: () => ({type: 'info'}),
  }),
]

const CaptureEditor = React.forwardRef<null | ReturnType<typeof useEditor>, object>(
  function CaptureEditor(_, ref) {
    const editor = useEditor()
    React.useImperativeHandle(ref, () => editor, [editor])
    return null
  },
)

async function renderComponent(
  initialValue: PortableTextBlock[],
  overrides?: Partial<MarkdownInputRulesProps>,
) {
  const editorRef = React.createRef<null | ReturnType<typeof useEditor>>()
  const events: PickerInsertEvent[] = []
  render(
    <EditorProvider initialConfig={{initialValue, schemaDefinition}}>
      <CaptureEditor ref={editorRef} />
      <MarkdownInputRules
        arrayTypeName="testContent"
        onInsert={(event) => events.push(event)}
        rules={rules}
        {...overrides}
      />
    </EditorProvider>,
  )
  const editor = editorRef.current!
  const seededKey = initialValue[0]?._key
  for (let attempt = 0; attempt < 100; attempt++) {
    if (editor.getSnapshot().context.value[0]?._key === seededKey) break
    // Polling is inherently sequential: each pass yields to the editor's
    // value-sync actor before re-checking.
    // oxlint-disable-next-line no-await-in-loop
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5))
    })
  }
  expect(editor.getSnapshot().context.value[0]?._key).toBe(seededKey)
  return {editor, events}
}

function textBlock(key: string, text: string): PortableTextBlock {
  return {
    _key: key,
    _type: 'block',
    children: [{_key: `${key}-span`, _type: 'span', marks: [], text}],
    markDefs: [],
    style: 'normal',
  }
}

describe('MarkdownInputRules component', () => {
  beforeEach(() => {
    openBlockSpy.calls.length = 0
  })

  it("notifies onInsert with the inserted block's key, type, and via", async () => {
    const {editor, events} = await renderComponent([textBlock('anchor', '>')])
    const point = {
      offset: 1,
      path: [{_key: 'anchor'}, 'children', {_key: 'anchor-span'}],
    }
    act(() => {
      editor.send({at: {anchor: point, focus: point}, type: 'select'})
    })
    act(() => {
      editor.send({text: ' ', type: 'insert.text'})
    })

    const callout = editor.getSnapshot().context.value.find((block) => block._type === 'callout')
    expect(callout).toBeDefined()
    expect(events).toEqual([{blockKey: callout!._key, blockType: 'callout', via: 'inputRule'}])
  })

  it('does not enable rules for block types the array disallows', async () => {
    const disallowed = [blockquoteRule({blockType: 'notInArray', createValue: () => ({})})]
    const editorRef = React.createRef<null | ReturnType<typeof useEditor>>()
    const events: PickerInsertEvent[] = []
    render(
      <EditorProvider
        initialConfig={{
          initialValue: [textBlock('anchor', '>')],
          schemaDefinition,
        }}
      >
        <CaptureEditor ref={editorRef} />
        <MarkdownInputRules
          arrayTypeName="testContent"
          onInsert={(event) => events.push(event)}
          rules={disallowed}
        />
      </EditorProvider>,
    )
    const editor = editorRef.current!
    for (let attempt = 0; attempt < 100; attempt++) {
      if (editor.getSnapshot().context.value[0]?._key === 'anchor') break
      // oxlint-disable-next-line no-await-in-loop -- sequential poll for editor sync
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 5))
      })
    }
    const point = {
      offset: 1,
      path: [{_key: 'anchor'}, 'children', {_key: 'anchor-span'}],
    }
    act(() => {
      editor.send({at: {anchor: point, focus: point}, type: 'select'})
    })
    act(() => {
      editor.send({text: ' ', type: 'insert.text'})
    })
    expect(events).toEqual([])
    expect(editor.getSnapshot().context.value.map((block) => block._type)).toEqual(['block'])
  })

  it('resolves rule block types through member type chains, inserting the member name', async () => {
    // wellKnownInputRules' fence targets `code`; the array only has
    // `{type: 'code', name: 'snippet'}`. The rule must activate and insert
    // a `snippet` block (the _type the array accepts).
    const {editor, events} = await renderComponent([textBlock('anchor', '```ts')], {
      arrayTypeName: 'aliasedContent',
      rules: [...wellKnownInputRules],
    })
    const point = {
      offset: 5,
      path: [{_key: 'anchor'}, 'children', {_key: 'anchor-span'}],
    }
    act(() => {
      editor.send({at: {anchor: point, focus: point}, type: 'select'})
    })
    act(() => {
      editor.send({text: ' ', type: 'insert.text'})
    })
    const snippet = editor.getSnapshot().context.value.find((block) => block._type === 'snippet')
    expect(snippet).toBeDefined()
    expect(snippet).toMatchObject({language: 'ts'})
    expect(events).toEqual([expect.objectContaining({blockType: 'snippet', via: 'inputRule'})])
  })

  it('opens inserted blocks by default and skips opening with openOnInsert: false', async () => {
    const first = await renderComponent([textBlock('anchor', '>')])
    const point = {
      offset: 1,
      path: [{_key: 'anchor'}, 'children', {_key: 'anchor-span'}],
    }
    act(() => {
      first.editor.send({at: {anchor: point, focus: point}, type: 'select'})
    })
    act(() => {
      first.editor.send({text: ' ', type: 'insert.text'})
    })
    expect(openBlockSpy.calls).toHaveLength(1)

    openBlockSpy.calls.length = 0
    const second = await renderComponent([textBlock('anchor2', '>')], {openOnInsert: false})
    const point2 = {
      offset: 1,
      path: [{_key: 'anchor2'}, 'children', {_key: 'anchor2-span'}],
    }
    act(() => {
      second.editor.send({at: {anchor: point2, focus: point2}, type: 'select'})
    })
    act(() => {
      second.editor.send({text: ' ', type: 'insert.text'})
    })
    expect(second.events).toHaveLength(1)
    expect(openBlockSpy.calls).toEqual([])
  })
})
