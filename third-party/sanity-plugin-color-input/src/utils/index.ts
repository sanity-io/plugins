export function isValidHex(hex: string) {
  return /^#([0-9A-F]{6}|[0-9A-F]{8})$/i.test(hex)
}

export function getContrastColor(hex?: string) {
  if (!hex || !isValidHex(hex)) return 'rgba(0,0,0,0.6)'
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness > 128 ? 'rgba(0,0,0,0.6)' : 'white'
}

export function hexToRgba(hex: string) {
  if (!isValidHex(hex)) return ''
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const a = hex.length === 9 ? parseFloat((parseInt(hex.slice(7, 9), 16) / 255).toFixed(2)) : 1
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

export function hexToHsl(hex: string) {
  if (!isValidHex(hex)) return ''

  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0,
    s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }

  const a = hex.length === 9 ? parseFloat((parseInt(hex.slice(7, 9), 16) / 255).toFixed(2)) : 1

  return `hsla(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%, ${a})`
}

export function hexToOklch(hex: string) {
  if (!isValidHex(hex)) return ''

  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255

  const srgbToLinear = (c: number) => (c > 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92)
  const lr = srgbToLinear(r)
  const lg = srgbToLinear(g)
  const lb = srgbToLinear(b)

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514458529 * lb
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb

  const l_ = Math.cbrt(l)
  const m_ = Math.cbrt(m)
  const s_ = Math.cbrt(s)

  let L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_
  const a_ok = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_
  const b_ok = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757973 * s_

  let C = Math.sqrt(a_ok * a_ok + b_ok * b_ok)
  let h = (Math.atan2(b_ok, a_ok) * 180) / Math.PI
  if (h < 0) {
    h += 360
  }

  if (C < 0.0001 || L <= 0.0001) {
    C = 0
    h = 0
  }
  if (L < 0) L = 0
  if (L > 1) L = 1

  const lStr = `${parseFloat((L * 100).toFixed(1))}%`
  const cStr = `${parseFloat(C.toFixed(3))}`
  const hStr = `${parseFloat(h.toFixed(1))}`

  const a = hex.length === 9 ? parseFloat((parseInt(hex.slice(7, 9), 16) / 255).toFixed(2)) : 1

  return a < 1 ? `oklch(${lStr} ${cStr} ${hStr} / ${a})` : `oklch(${lStr} ${cStr} ${hStr})`
}

export function getGradientString(angle: number, color1: string, color2: string) {
  const c1 = isValidHex(color1) ? color1 : 'transparent'
  const c2 = isValidHex(color2) ? color2 : 'transparent'
  return `linear-gradient(${angle}deg, ${c1}, ${c2})`
}

import type { SchemaType } from 'sanity'

export type PresetColor = string | { hex: string; hex2?: string; angle?: number }

export function resolveOption<T>(
  schemaType: SchemaType | undefined,
  optionName: string,
  defaultValue: T,
): T {
  let currentType: SchemaType | undefined = schemaType
  let depth = 0
  while (currentType && depth < 10) {
    const value = currentType?.options?.[optionName]
    if (value !== undefined) {
      return value as T
    }
    currentType = currentType?.type
    depth++
  }
  return defaultValue
}

export function resolveColors(
  schemaType: SchemaType | undefined,
  fallbackColors: PresetColor[],
): PresetColor[] {
  const colors = resolveOption<PresetColor[] | undefined>(schemaType, 'colors', undefined)
  if (Array.isArray(colors) && colors.length > 0) {
    return colors
  }
  return fallbackColors
}
