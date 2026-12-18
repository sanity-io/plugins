/**
 * Checkerboard transparency backdrop.
 *
 * Forked from
 * {@link https://github.com/casesandberg/react-color/blob/v2.19.3/src/components/common/Checkboard.js | react-color's Checkboard}
 * (MIT, Copyright (c) 2015 Case Sandberg). See the plugin LICENSE. The upstream
 * `children` cloning branch is dropped as it is unused here.
 */
import type {CSSProperties, ReactElement} from 'react'

import * as checkboardHelper from './helpers/checkboard'
import type {CheckboardRenderers, RenderersProps} from './types'

import * as styles from './Checkboard.module.css'

interface CheckboardStyle extends CSSProperties {
  '--color-input-checkboard-radius'?: string | undefined
  '--color-input-checkboard-shadow'?: string | undefined
  '--color-input-checkboard-bg'?: string | undefined
}

const EMPTY_RENDERERS: CheckboardRenderers = {}

export interface CheckboardProps extends RenderersProps {
  white?: string | undefined
  grey?: string | undefined
  size?: number | undefined
  borderRadius?: string | undefined
  boxShadow?: string | undefined
}

export function Checkboard({
  white = 'transparent',
  grey = 'rgba(0,0,0,.08)',
  size = 8,
  renderers = EMPTY_RENDERERS,
  borderRadius,
  boxShadow,
}: CheckboardProps): ReactElement {
  const background = checkboardHelper.get(white, grey, size, renderers.canvas)
  const style: CheckboardStyle = {
    '--color-input-checkboard-radius': borderRadius,
    '--color-input-checkboard-shadow': boxShadow,
    '--color-input-checkboard-bg': background ? `url(${background}) center left` : undefined,
  }
  return <div className={styles.checkboard} style={style} />
}
