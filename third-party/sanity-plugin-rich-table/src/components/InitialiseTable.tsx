import {Box, Button, Card, Flex, Text} from '@sanity/ui'
import {ComponentType, useCallback, useEffect, useRef, useState} from 'react'
import {FormPatch, FormPatchJSONValue, OperationsAPI, PatchEvent} from 'sanity'
import {SANITY_PATCH_TYPE} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {ColumnHeader} from '../schemas/columnHeader.object'
import {RichTableRowType} from '../schemas/row.object'
import {createEmptyCell} from '../utils/createEmptyCell'
import {generateKey} from '../utils/generateKey'
import {onKeyDownSelectCells} from '../utils/onKeyDownSelect'
import InitialiseGrid from './InitialiseGrid'

export type TableSize = {rows: number; cols: number}

interface InitialiseTableProps {
  /** Maximum number of rows to display in the size picker */
  maxRows?: number
  /** Maximum number of columns to display in the size picker */
  maxCols?: number
  path: string
  /** Patch function from Sanity document operations for optimistic changes */
  patch: OperationsAPI['patch']
  isInPortableText?: boolean
  isInArray?: boolean
  readOnly: boolean | undefined
  onChange: (patch: FormPatch | FormPatch[] | PatchEvent) => void
}

const CELL_SIZE = 28
const GAP = 6

const InitialiseTable: ComponentType<InitialiseTableProps> = ({
  maxRows = 10,
  maxCols = 10,
  path,
  patch,
  isInPortableText,
  isInArray,
  readOnly,
  onChange,
}) => {
  // * STATES
  // Selected states for selection to commit
  const [selected, setSelected] = useState<TableSize>({
    rows: 0,
    cols: 0,
  })
  // Hovered states for mouseover selection
  const [hover, setHover] = useState<TableSize>({rows: 0, cols: 0})

  // Dragging states for click-and-drag selection
  const [dragging, setDragging] = useState<boolean>(false)
  const [dragStart, setDragStart] = useState<TableSize | null>(null)
  // Synchronous guard so a single drag commits exactly once. Releasing inside
  // the component fires BOTH the Card's `onMouseUp` and the window-level
  // `mouseup` fallback in the same tick — each still sees `dragging === true`
  // (state hasn't re-rendered), so without this ref the table is committed
  // twice. The ref clears synchronously, so the second handler is a no-op.
  const dragCommittedRef = useRef(false)

  // * HELPERS
  const computeRect = (a: TableSize, b: TableSize) => {
    const rows = Math.abs(b.rows - a.rows) + 1
    const cols = Math.abs(b.cols - a.cols) + 1
    return {rows, cols}
  }
  const handleCommit = useCallback(
    (rowCount: number, cols: number) => {
      setSelected({rows: rowCount, cols: cols})

      // Prepare the initial table value. Generate a fresh `cells` array — with
      // fresh cell/block `_key`s — for EACH row; reusing one array reference across
      // rows would share cell objects and duplicate their keys.
      const rows: RichTableRowType[] = Array.from({length: rowCount ?? 1}, () => ({
        _type: 'row',
        cells: Array.from({length: cols ?? 1}, () => createEmptyCell()),
        _key: generateKey(),
      }))

      // New column header item (title uses current header count when available)
      const columnHeaders: Array<ColumnHeader & {_type: string}> = Array.from(
        {length: cols ?? 1},
        (_, index) => ({
          _type: 'columnHeader',
          _key: generateKey(),
          cellIndex: index,
        }),
      )
      const initialTableValue = {
        columnHeaders: columnHeaders,
        rows: rows,
        hasColumnTitles: true,
        hasRowTitles: true,
      }

      // ** Prepare patches
      if (isInPortableText || isInArray) {
        // As a Portable Text block or object-array member, the rich table object
        // already exists with its own `_type` and `_key` (assigned when it was
        // inserted). Patch only the table's *fields* through the relative form
        // `onChange` API. Clearing the value to `{}` or replacing it wholesale
        // would strip `_type`/`_key` and leave an invalid array item — or, in
        // Portable Text, the "Block … is missing a type name" error.
        return onChange(
          PatchEvent.from([
            {type: 'setIfMissing', path: [], value: {}, patchType: SANITY_PATCH_TYPE},
            {
              type: 'set',
              path: ['columnHeaders'],
              value: columnHeaders as unknown as FormPatchJSONValue,
              patchType: SANITY_PATCH_TYPE,
            },
            {
              type: 'set',
              path: ['rows'],
              value: rows as unknown as FormPatchJSONValue,
              patchType: SANITY_PATCH_TYPE,
            },
            {type: 'set', path: ['hasColumnTitles'], value: true, patchType: SANITY_PATCH_TYPE},
            {type: 'set', path: ['hasRowTitles'], value: true, patchType: SANITY_PATCH_TYPE},
          ]),
        )
      }

      // Plain object field (top-level, or nested inside an array item's object).
      // Materialise the field with an empty object first via the relative
      // `onChange` — passing the absolute document path here throws "Cannot apply
      // deep operations on primitive values" when the field is nested inside an
      // array item (SAPP-3812) — then set the full value via the
      // document-operations patch.
      onChange(PatchEvent.from([{type: 'set', path: [], value: {}, patchType: SANITY_PATCH_TYPE}]))
      return patch.execute([
        {
          set: {
            [path]: initialTableValue,
          },
        },
      ])
    },
    [path, patch, isInPortableText, isInArray, onChange],
  )
  // * COMMIT SELECTION
  const effectiveRows = selected.rows || hover.rows
  const effectiveCols = selected.cols || hover.cols

  // Finalize a drag, committing at most once (see `dragCommittedRef`). Shared by
  // the Card's `onMouseUp` and the window-level fallback below.
  const endDrag = useCallback(() => {
    if (dragCommittedRef.current) {
      setDragging(false)
      setDragStart(null)
      return
    }
    if (dragging && hover.rows > 0 && hover.cols > 0) {
      dragCommittedRef.current = true
      handleCommit(hover.rows, hover.cols)
    }
    setDragging(false)
    setDragStart(null)
  }, [dragging, hover, handleCommit])

  // window-level mouseup to finalize drag if releasing outside component
  useEffect(() => {
    window.addEventListener('mouseup', endDrag)
    return () => window.removeEventListener('mouseup', endDrag)
  }, [endDrag])

  return (
    <Card
      padding={3}
      border
      radius={4}
      tabIndex={0}
      onMouseLeave={() => setHover({rows: 0, cols: 0})}
      onKeyDown={(e) =>
        !readOnly &&
        onKeyDownSelectCells({
          e,
          selected,
          setSelected,
          maxCols,
          maxRows,
          onChange: () => handleCommit(selected.rows, selected.cols),
        })
      }
      onMouseUp={endDrag}
      aria-label="Table size picker"
      style={{
        display: 'inline-block',
        userSelect: 'none',
      }}
    >
      {/* Screen reader announcements. Visually hidden via inline styles because the
          plugin ships no global `.sr-only` utility and Studio doesn't provide one. */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0,
        }}
      >
        {hover.rows > 0 && hover.cols > 0
          ? `Selected: ${hover.rows} rows by ${hover.cols} columns`
          : 'No selection'}
      </div>
      <Flex justify={'center'}>
        <InitialiseGrid
          padding={4}
          $cellSize={CELL_SIZE}
          $gap={GAP}
          $maxHeight={Math.min(maxRows, 10) * (CELL_SIZE + GAP)}
          $maxWidth={Math.min(maxCols, 10) * (CELL_SIZE + GAP)}
          $maxRows={maxRows}
          $maxCols={maxCols}
        >
          {Array.from({length: maxRows}).map((_, rIdx) =>
            Array.from({length: maxCols}).map((__, cIdx) => {
              const rowCount = rIdx + 1
              const colCount = cIdx + 1
              const highlighted = rowCount <= effectiveRows && colCount <= effectiveCols
              const isSelected = rowCount <= selected.rows && colCount <= selected.cols
              return (
                <Button
                  key={`${rowCount}-${colCount}`}
                  onMouseEnter={() => {
                    if (dragging && dragStart) {
                      const rect = computeRect(dragStart, {rows: rowCount, cols: colCount})
                      setHover(rect)
                    } else {
                      setHover({rows: rowCount, cols: colCount})
                    }
                  }}
                  onMouseDown={(e) => {
                    if (readOnly) return
                    // only start drag on primary button
                    if (e.button !== 0) return
                    e.preventDefault()
                    e.stopPropagation()
                    dragCommittedRef.current = false
                    setDragging(true)
                    const start = {rows: rowCount, cols: colCount}
                    setDragStart(start)
                    setHover(start)
                  }}
                  onClick={() => {
                    // keep single-click commit for accessibility
                    if (!dragging) handleCommit(rowCount, colCount)
                  }}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`Select ${rowCount} rows by ${colCount} columns`}
                  tone={highlighted ? 'primary' : 'default'}
                  mode={highlighted ? 'default' : 'ghost'}
                  style={{
                    width: CELL_SIZE,
                    height: CELL_SIZE,
                    boxSizing: 'border-box',
                  }}
                  disabled={readOnly}
                />
              )
            }),
          )}
        </InitialiseGrid>
      </Flex>
      <Flex align={'center'} justify={'space-around'} gap={3}>
        <Box>
          <Text size={1}>Selected: {`${hover.rows} × ${hover.cols}`}</Text>
        </Box>

        <Button
          onClick={() => {
            setSelected({rows: 0, cols: 0})
            setHover({rows: 0, cols: 0})
          }}
          mode={'bleed'}
          aria-label="Clear selection"
          fontSize={0}
          muted
          text={'Clear'}
          disabled={readOnly}
        />
      </Flex>
    </Card>
  )
}
export default InitialiseTable
