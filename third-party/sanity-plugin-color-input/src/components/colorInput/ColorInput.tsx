import { useCallback, useEffect, useState } from 'react'
import { Flex, useToast } from '@sanity/ui'
import { PatchEvent, set, setIfMissing, unset, type ObjectInputProps } from 'sanity'
import { PRESET_COLORS } from '../../constants'
import {
  isValidHex,
  hexToRgba,
  hexToHsl,
  hexToOklch,
  getGradientString,
  resolveColors,
  resolveOption,
  type PresetColor,
} from '../../utils'
import { ColorPickerInputs } from './ColorPickerInputs'
import { ModeToggle } from './ModeToggle'
import { Preview } from './Preview'
import { Presets } from './Presets'
import { ValueOutputs } from './ValueOutputs'

type ColorPatch =
  ReturnType<typeof set> | ReturnType<typeof unset> | ReturnType<typeof setIfMissing>

export function CustomColorPicker(props: ObjectInputProps) {
  const { value, onChange, elementProps, schemaType } = props
  const toast = useToast()

  const colorsList = resolveColors(schemaType, PRESET_COLORS)
  const disablePresets = resolveOption(schemaType, 'disablePresets', false)
  const disableCopyValues = resolveOption(schemaType, 'disableCopyValues', false)
  const enableAlpha = resolveOption(schemaType, 'enableAlpha', false)

  const currentHex = value?.hex || ''
  const currentHex2 = value?.hex2 || ''
  const currentIsGradient = value?.isGradient || false
  const currentAngle = value?.angle || 180

  const [localValue, setLocalValue] = useState<string>(currentHex.slice(0, 7))
  const [localAlpha, setLocalAlpha] = useState<string>(
    currentHex.length === 9 ? currentHex.slice(7, 9) : 'ff',
  )
  const [localValue2, setLocalValue2] = useState<string>(currentHex2.slice(0, 7))
  const [localAlpha2, setLocalAlpha2] = useState<string>(
    currentHex2.length === 9 ? currentHex2.slice(7, 9) : 'ff',
  )
  const [isGradient, setIsGradient] = useState<boolean>(currentIsGradient)
  const [angle, setAngle] = useState<number>(currentAngle)

  useEffect(() => {
    setLocalValue(currentHex.slice(0, 7))
    setLocalAlpha(currentHex.length === 9 ? currentHex.slice(7, 9) : 'ff')
    setLocalValue2(currentHex2.slice(0, 7))
    setLocalAlpha2(currentHex2.length === 9 ? currentHex2.slice(7, 9) : 'ff')
    setIsGradient(currentIsGradient)
    setAngle(currentAngle)
  }, [currentHex, currentHex2, currentIsGradient, currentAngle])

  useEffect(() => {
    const finalHex1 = localValue ? (enableAlpha ? `${localValue}${localAlpha}` : localValue) : ''
    const finalHex2 = localValue2
      ? enableAlpha
        ? `${localValue2}${localAlpha2}`
        : localValue2
      : ''

    if (
      finalHex1 === currentHex &&
      finalHex2 === currentHex2 &&
      isGradient === currentIsGradient &&
      angle === currentAngle
    )
      return

    const timeout = setTimeout(() => {
      if (finalHex1 && !isValidHex(finalHex1)) return
      if (isGradient && finalHex2 && !isValidHex(finalHex2)) return

      if (!isGradient && !finalHex1) {
        onChange(PatchEvent.from(unset()))
        return
      }

      const patches: ColorPatch[] = [
        setIfMissing({ _type: 'color' }),
        set(isGradient, ['isGradient']),
      ]
      if (finalHex1) {
        patches.push(set(finalHex1, ['hex']))
        patches.push(set(hexToRgba(finalHex1), ['rgba']))
        patches.push(set(hexToHsl(finalHex1), ['hsl']))
        patches.push(set(hexToOklch(finalHex1), ['oklch']))
        patches.push(unset(['alpha']))
      } else {
        patches.push(unset(['hex']))
        patches.push(unset(['rgba']))
        patches.push(unset(['hsl']))
        patches.push(unset(['oklch']))
        patches.push(unset(['alpha']))
      }

      if (isGradient) {
        patches.push(set(angle, ['angle']))

        if (finalHex2) {
          patches.push(set(finalHex2, ['hex2']))
        } else {
          patches.push(unset(['hex2']))
        }

        if (finalHex1 && finalHex2) {
          patches.push(set(getGradientString(angle, finalHex1, finalHex2), ['css']))
        } else {
          patches.push(unset(['css']))
        }
      } else {
        patches.push(unset(['hex2']))
        patches.push(unset(['angle']))
        patches.push(unset(['css']))
      }

      onChange(PatchEvent.from(patches))
    }, 300)

    return () => clearTimeout(timeout)
  }, [
    localValue,
    localAlpha,
    localValue2,
    localAlpha2,
    isGradient,
    angle,
    currentHex,
    currentHex2,
    currentIsGradient,
    currentAngle,
    onChange,
    enableAlpha,
  ])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.currentTarget.value)
  }, [])

  const handleInput2Change = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue2(e.currentTarget.value)
  }, [])

  const handleAngleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setAngle(Number(e.currentTarget.value))
  }, [])

  const handleAlphaChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    let val = Number(e.currentTarget.value)
    if (isNaN(val)) val = 100
    if (val < 0) val = 0
    if (val > 100) val = 100
    const newAlpha = val / 100
    const alphaHex = Math.round(newAlpha * 255)
      .toString(16)
      .padStart(2, '0')
    setLocalAlpha(alphaHex)
  }, [])

  const handleAlpha2Change = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    let val = Number(e.currentTarget.value)
    if (isNaN(val)) val = 100
    if (val < 0) val = 0
    if (val > 100) val = 100
    const newAlpha = val / 100
    const alphaHex = Math.round(newAlpha * 255)
      .toString(16)
      .padStart(2, '0')
    setLocalAlpha2(alphaHex)
  }, [])

  const handlePresetClick = useCallback((preset: PresetColor) => {
    if (typeof preset === 'string') {
      setLocalValue(preset.slice(0, 7))
      setLocalAlpha(preset.length === 9 ? preset.slice(7, 9) : 'ff')
      setIsGradient(false)
    } else {
      setLocalValue(preset.hex.slice(0, 7))
      setLocalAlpha(preset.hex.length === 9 ? preset.hex.slice(7, 9) : 'ff')
      if (preset.hex2) {
        setLocalValue2(preset.hex2.slice(0, 7))
        setLocalAlpha2(preset.hex2.length === 9 ? preset.hex2.slice(7, 9) : 'ff')
        setIsGradient(true)
        if (preset.angle !== undefined) setAngle(preset.angle)
      } else {
        setIsGradient(false)
      }
    }
  }, [])

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.push({ title: `Copied ${label}`, status: 'success' })
    } catch {
      toast.push({ title: 'Copy failed', status: 'error' })
    }
  }

  const handleModeChange = useCallback(() => {
    setIsGradient((prev) => !prev)
  }, [])

  return (
    <Flex direction="column" gap={3}>
      {/* Mode Toggle */}
      <ModeToggle isGradient={isGradient} onChange={handleModeChange} />

      {/* Picker + Input */}
      <ColorPickerInputs
        localValue={localValue}
        localValue2={localValue2}
        localAlpha={localAlpha}
        localAlpha2={localAlpha2}
        angle={angle}
        isGradient={isGradient}
        enableAlpha={enableAlpha}
        elementProps={elementProps}
        handleInputChange={handleInputChange}
        handleInput2Change={handleInput2Change}
        handleAlphaChange={handleAlphaChange}
        handleAlpha2Change={handleAlpha2Change}
        handleAngleChange={handleAngleChange}
      />

      {/* Preview */}
      <Preview
        isGradient={isGradient}
        angle={angle}
        localValue={localValue ? (enableAlpha ? `${localValue}${localAlpha}` : localValue) : ''}
        localValue2={
          localValue2 ? (enableAlpha ? `${localValue2}${localAlpha2}` : localValue2) : ''
        }
      />

      {/* Presets */}
      {!disablePresets && (
        <Presets
          colorsList={colorsList}
          localValue={localValue ? (enableAlpha ? `${localValue}${localAlpha}` : localValue) : ''}
          localValue2={
            localValue2 ? (enableAlpha ? `${localValue2}${localAlpha2}` : localValue2) : ''
          }
          isGradient={isGradient}
          angle={angle}
          onPresetClick={handlePresetClick}
        />
      )}

      {/* Output Values */}
      {!disableCopyValues && (
        <ValueOutputs
          localValue={localValue ? (enableAlpha ? `${localValue}${localAlpha}` : localValue) : ''}
          localValue2={
            localValue2 ? (enableAlpha ? `${localValue2}${localAlpha2}` : localValue2) : ''
          }
          isGradient={isGradient}
          angle={angle}
          onCopy={copyToClipboard}
        />
      )}
    </Flex>
  )
}
