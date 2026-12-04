import {Box, Portal, ThemeProvider, studioTheme, useGlobalKeyDown, usePrefersDark} from '@sanity/ui'
import {SanityDocument, EditorLayout, DialogLabels} from './types'
import Editor from './Editor'
import React, {useCallback, useContext} from 'react'
import isHotkey from 'is-hotkey'
import defaultLayout from './defaultLayout'
import {FormValueContext} from 'sanity/_singletons'

interface SelectedAsset {
  [key: string]: any
}

type ToolType = {props?: {layouts?: EditorLayout[]}} | string

type Props = {
  // User-provided. See README for how they set it up
  layouts: EditorLayout[]
  dialog?: DialogLabels
  // The props below are provided by Sanity
  /**
   * Exclusive to asset source dialogs.
   */
  onClose?: () => void
  /**
   * Exclusive to asset source dialogs.
   */
  onSelect?: () => void
  /**
   * Exclusive to studio tools.
   */
  tool?: ToolType
  selectedAssets?: SelectedAsset[]
  selectionType: 'single'
  darkMode?: boolean
}
const MediaEditor: React.FC<Props> = (props) => {
  const {tool, onClose, dialog, onSelect} = props

  const prefersDark = usePrefersDark()
  const scheme = prefersDark ? 'dark' : 'light'

  const handleGlobalKeyDown = useCallback((event: KeyboardEvent) => {
    if (isHotkey('esc', event) && onClose) {
      onClose()
    }
  }, [])
  useGlobalKeyDown(handleGlobalKeyDown)

  const _document = useContext(FormValueContext)?.value as SanityDocument | undefined

  let layouts = (typeof tool === 'object' && tool.props?.layouts) || props.layouts
  layouts = layouts?.filter((layout) => layout.prepare && layout.component)

  if (!layouts?.length) {
    layouts = [defaultLayout]
  }
  if (!layouts?.length) {
    if (onClose) {
      onClose()
    }
    return null
  }

  const document: SanityDocument = _document || ({_id: 'unknown'} as const)

  const editorProps = {
    document,
    layouts,
    onSelect,
    onClose,
    dialog,
  }
  return (
    <ThemeProvider theme={studioTheme}>
      {tool ? (
        <Box
          style={{
            height: '100%',
            position: 'relative',
          }}
        >
          <Editor scheme={scheme} {...editorProps} />
        </Box>
      ) : (
        <Portal>
          <Box
            style={{
              bottom: 0,
              height: 'auto',
              left: 0,
              position: 'fixed',
              top: 50,
              width: '100%',
              zIndex: 25002,
            }}
          >
            <Editor scheme={scheme} {...editorProps} />
          </Box>
        </Portal>
      )}
    </ThemeProvider>
  )
}

export default MediaEditor
