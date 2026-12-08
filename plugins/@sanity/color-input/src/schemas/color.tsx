import type {CSSProperties} from 'react'
import {defineType, type ObjectDefinition} from 'sanity'

import {ColorInput} from '../LazyColorInput'
import {type ColorOptions} from '../types'

import * as styles from './colorPreview.module.css'

interface ColorPreviewStyle extends CSSProperties {
  '--color-input-color-preview-bg': string
  '--color-input-color-preview-opacity': string
}

const round = (val: number = 1) => Math.round(val * 100)

const colorTypeName = 'color'

/**
 * @public
 */
export interface ColorDefinition extends Omit<ObjectDefinition, 'type' | 'fields' | 'options'> {
  type: typeof colorTypeName
  options?: ColorOptions
}

declare module 'sanity' {
  // makes type: 'color' narrow correctly when using defineType/defineField/defineArrayMember
  export interface IntrinsicDefinitions {
    color: ColorDefinition
  }
}

function ColorPreviewMedia({hex, alpha}: {hex?: string; alpha?: number}) {
  const style: ColorPreviewStyle = {
    '--color-input-color-preview-bg': hex ?? '#000',
    '--color-input-color-preview-opacity': String(alpha ?? 1),
  }
  return <div className={styles.colorPreview} style={style} />
}

export const color = defineType({
  name: colorTypeName,
  type: 'object',
  title: 'Color',
  components: {input: ColorInput},
  fields: [
    {
      title: 'Hex',
      name: 'hex',
      type: 'string',
    },
    {
      title: 'Alpha',
      name: 'alpha',
      type: 'number',
    },
    {
      title: 'Hue Saturation Lightness',
      name: 'hsl',
      type: 'hslaColor',
    },
    {
      title: 'Hue Saturation Value',
      name: 'hsv',
      type: 'hsvaColor',
    },
    {
      title: 'Red Green Blue (rgb)',
      name: 'rgb',
      type: 'rgbaColor',
    },
  ],
  preview: {
    select: {
      title: 'hex',
      alpha: 'alpha',
      hex: 'hex',
      hsl: 'hsl',
    },
    prepare({
      title,
      hex,
      hsl,
      alpha,
    }: {
      title?: string
      alpha?: number
      hex?: string
      hsl?: {h: number; s: number; l: number}
    }) {
      let subtitle = hex || 'No color set'
      if (hsl) {
        subtitle = `H:${round(hsl.h)} S:${round(hsl.s)} L:${round(hsl.l)} A:${round(alpha)}`
      }
      return {
        title: title || 'Color',
        subtitle: subtitle,
        media: () => <ColorPreviewMedia hex={hex} alpha={alpha} />,
      }
    },
  },
})
