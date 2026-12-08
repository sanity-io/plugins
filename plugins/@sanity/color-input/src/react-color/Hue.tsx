/**
 * Hue slider.
 *
 * Forked from
 * {@link https://github.com/casesandberg/react-color/blob/v2.19.3/src/components/common/Hue.js | react-color's Hue}
 * (MIT, Copyright (c) 2015 Case Sandberg). See the plugin LICENSE.
 */
import {useRef, type CSSProperties, type ReactElement} from 'react'

import * as hue from './helpers/hue'
import {useDrag} from './helpers/useDrag'
import type {ColorChangeHandler, HSLColor, HueColorResult, PickerEvent} from './types'

import * as styles from './Hue.module.css'

interface HueStyle extends CSSProperties {
  '--color-input-hue-radius'?: string | undefined
  '--color-input-hue-shadow'?: string | undefined
  '--color-input-hue-pointer-left'?: string | undefined
  '--color-input-hue-pointer-top'?: string | undefined
}

const gradient = {horizontal: styles.gradientHorizontal, vertical: styles.gradientVertical}
const pointer = {horizontal: styles.pointerHorizontal, vertical: styles.pointerVertical}

export interface HueProps {
  hsl: HSLColor
  direction?: 'horizontal' | 'vertical' | undefined
  radius?: string | undefined
  shadow?: string | undefined
  onChange?: ColorChangeHandler<HueColorResult> | undefined
}

export function Hue({
  hsl,
  direction = 'horizontal',
  radius,
  shadow,
  onChange,
}: HueProps): ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const handleChange = (event: PickerEvent) => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const change = hue.calculateChange(event, direction, hsl, container)
    if (change && typeof onChange === 'function') {
      onChange(change)
    }
  }

  useDrag(containerRef, {
    onDragStart: (event) => {
      handleChange(event)
      return true
    },
    onDrag: handleChange,
  })

  const pointerDirection = direction === 'vertical' ? 'vertical' : 'horizontal'

  const style: HueStyle = {
    '--color-input-hue-radius': radius,
    '--color-input-hue-shadow': shadow,
    '--color-input-hue-pointer-left':
      pointerDirection === 'horizontal' ? `${(hsl.h * 100) / 360}%` : undefined,
    '--color-input-hue-pointer-top':
      pointerDirection === 'vertical' ? `${-((hsl.h * 100) / 360) + 100}%` : undefined,
  }

  return (
    <div className={styles.root} style={style}>
      <div
        className={gradient[pointerDirection]}
        ref={containerRef}
        onTouchMove={handleChange}
        onTouchStart={handleChange}
      >
        <div className={pointer[pointerDirection]}>
          <div className={styles.pointerKnob} />
        </div>
      </div>
    </div>
  )
}
