import {Box, Flex, useTheme_v2} from '@sanity/ui'
import {useCallback, type CSSProperties} from 'react'

import {
  type Color,
  type ColorChangeHandler,
  EditableInput,
  type HSLColor,
  isValidHex,
  type RGBColor,
} from './react-color'

/** The custom properties `react-color/EditableInput.module.css` reads */
interface FieldsStyle extends CSSProperties {
  '--color-input-field-border': string
  '--color-input-field-fg': string
  '--color-input-field-bg': string
  '--color-input-field-font-size'?: string | undefined
  '--color-input-field-label-font-size'?: string | undefined
  '--color-input-field-label-fg': string
}

interface ColorPickerFieldsProps {
  rgb?: RGBColor
  hsl?: HSLColor
  hex?: string
  disableAlpha: boolean
  onChange: ColorChangeHandler<Color>
}

export const ColorPickerFields = ({
  onChange,
  rgb,
  hsl,
  hex,
  disableAlpha,
}: ColorPickerFieldsProps): React.JSX.Element => {
  const {color, font} = useTheme_v2()
  const inputEnabled = color.input.default.enabled
  const textFontSize = font.text.sizes[0]?.fontSize
  const labelFontSize = font.label.sizes[0]?.fontSize

  const handleChange: ColorChangeHandler<Record<string, string>> = useCallback(
    (data) => {
      if ('hex' in data && data['hex'] && isValidHex(data['hex'])) {
        onChange({
          hex: data['hex'],
          source: 'hex',
        })
      } else if (
        rgb &&
        (('r' in data && data['r']) || ('g' in data && data['g']) || ('b' in data && data['b']))
      ) {
        onChange({
          r: Number(data['r']) || rgb.r,
          g: Number(data['g']) || rgb.g,
          b: Number(data['b']) || rgb.b,
          a: rgb.a,
          source: 'rgb',
        })
      } else if (hsl && 'a' in data && data['a']) {
        let alpha = Number(data['a'])
        if (alpha < 0) {
          alpha = 0
        } else if (alpha > 100) {
          alpha = 100
        }
        alpha /= 100

        onChange({
          h: hsl.h,
          s: hsl.s,
          l: hsl.l,
          a: alpha,
          source: 'hsl',
        })
      }
    },
    [onChange, hsl, rgb],
  )

  const style: FieldsStyle = {
    '--color-input-field-border': inputEnabled.border,
    '--color-input-field-fg': inputEnabled.fg,
    '--color-input-field-bg': inputEnabled.bg,
    '--color-input-field-font-size': textFontSize === undefined ? undefined : `${textFontSize}px`,
    '--color-input-field-label-font-size':
      labelFontSize === undefined ? undefined : `${labelFontSize}px`,
    '--color-input-field-label-fg': color.fg,
  }

  return (
    <Flex style={style}>
      <Box flex={2} marginRight={1}>
        <EditableInput label="hex" value={hex?.replace('#', '')} onChange={handleChange} />
      </Box>
      <Box flex={1} marginRight={1}>
        <EditableInput label="r" value={rgb?.r} onChange={handleChange} dragLabel dragMax={255} />
      </Box>
      <Box flex={1} marginRight={1}>
        <EditableInput label="g" value={rgb?.g} onChange={handleChange} dragLabel dragMax={255} />
      </Box>
      <Box flex={1} marginRight={1}>
        <EditableInput label="b" value={rgb?.b} onChange={handleChange} dragLabel dragMax={255} />
      </Box>
      {!disableAlpha && (
        <Box flex={1}>
          <EditableInput
            label="a"
            value={Math.round((rgb?.a ?? 1) * 100)}
            onChange={handleChange}
            dragLabel
            dragMax={100}
          />
        </Box>
      )}
    </Flex>
  )
}
