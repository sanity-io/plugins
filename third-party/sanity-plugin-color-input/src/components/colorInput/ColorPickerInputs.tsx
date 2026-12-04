import { Flex, Box, Text, TextInput } from '@sanity/ui'
import styled from 'styled-components'
import { CustomInput } from './CustomInput'
import type { ObjectInputProps } from 'sanity'

export const PercentIcon = () => (
  <Text size={1} muted>
    %
  </Text>
)

export const StyledTextInput = styled(TextInput)`
  & input[type='number']::-webkit-inner-spin-button,
  & input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  & input[type='number'] {
    -moz-appearance: textfield;
  }
`

interface ColorPickerInputsProps {
  localValue: string
  localValue2: string
  localAlpha: string
  localAlpha2: string
  angle: number
  isGradient: boolean
  enableAlpha: boolean
  elementProps: ObjectInputProps['elementProps']
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleInput2Change: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleAlphaChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleAlpha2Change: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleAngleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function ColorPickerInputs(props: ColorPickerInputsProps) {
  const {
    localValue,
    localValue2,
    localAlpha,
    localAlpha2,
    angle,
    isGradient,
    enableAlpha,
    elementProps,
    handleInputChange,
    handleInput2Change,
    handleAlphaChange,
    handleAlpha2Change,
    handleAngleChange,
  } = props

  return (
    <Flex direction="column" gap={3}>
      <Flex gap={3} align="center">
        <Box flex={1}>
          <CustomInput
            value={localValue}
            onChange={handleInputChange}
            placeholder="#000000"
            elementProps={elementProps}
          />
        </Box>
        {enableAlpha && (
          <Box style={{ width: '90px', position: 'relative' }}>
            <StyledTextInput
              type="number"
              min={0}
              max={100}
              value={Math.round((parseInt(localAlpha || 'ff', 16) / 255) * 100).toString()}
              onChange={handleAlphaChange}
            />
            <Flex
              align="center"
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                right: '12px',
                pointerEvents: 'none',
              }}
            >
              <PercentIcon />
            </Flex>
          </Box>
        )}
      </Flex>

      {isGradient && (
        <>
          <Flex gap={3} align="center">
            <Box flex={1}>
              <CustomInput
                value={localValue2}
                onChange={handleInput2Change}
                placeholder="#000000"
              />
            </Box>
            {enableAlpha && (
              <Box style={{ width: '90px', position: 'relative' }}>
                <StyledTextInput
                  type="number"
                  min={0}
                  max={100}
                  value={Math.round((parseInt(localAlpha2 || 'ff', 16) / 255) * 100).toString()}
                  onChange={handleAlpha2Change}
                />
                <Flex
                  align="center"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    right: '12px',
                    pointerEvents: 'none',
                  }}
                >
                  <PercentIcon />
                </Flex>
              </Box>
            )}
          </Flex>

          {/* Angle Slider */}
          <Flex direction="column" gap={2}>
            <Flex justify="space-between" align="center">
              <Text size={1} weight="semibold" muted>
                Angle
              </Text>
              <Text size={1} muted>
                {angle}°
              </Text>
            </Flex>
            <input
              type="range"
              min="0"
              max={360}
              value={angle}
              onChange={handleAngleChange}
              style={{ width: '100%', accentColor: 'var(--card-focus-ring-color, #1a0dab)' }}
            />
          </Flex>
        </>
      )}
    </Flex>
  )
}
