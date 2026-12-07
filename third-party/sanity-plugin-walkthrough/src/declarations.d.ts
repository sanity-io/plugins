declare module 'react-copy-to-clipboard' {
  import type {ComponentType, ReactNode} from 'react'

  export interface CopyToClipboardProps {
    text: string
    onCopy?: (text: string, result: boolean) => void
    options?: {debug?: boolean; message?: string; format?: string}
    children?: ReactNode
  }

  const CopyToClipboard: ComponentType<CopyToClipboardProps>
  export default CopyToClipboard
}

declare module 'react-syntax-highlighter' {
  import type {ComponentType, CSSProperties, ReactNode} from 'react'

  export interface SyntaxHighlighterProps {
    language?: string
    style?: Record<string, CSSProperties>
    customStyle?: CSSProperties
    children?: ReactNode
  }

  const SyntaxHighlighter: ComponentType<SyntaxHighlighterProps>
  export default SyntaxHighlighter
}

declare module 'react-syntax-highlighter/dist/esm/styles/hljs' {
  import type {CSSProperties} from 'react'

  export const a11yDark: Record<string, CSSProperties>
  export const a11yLight: Record<string, CSSProperties>
}
