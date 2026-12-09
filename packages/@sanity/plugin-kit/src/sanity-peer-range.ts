/** A version as `[major, minor, patch]`. */
export type Version = readonly [number, number, number]

const BOUND = /^(\^|~|>=|=)?v?(\d+)(?:\.(\d+|x|\*))?(?:\.(\d+|x|\*))?(?:-[\w.-]+)?$/

function part(value: string | undefined): number {
  return value === undefined || value === 'x' || value === '*' ? 0 : Number(value)
}

export function parseVersion(version: string): Version | undefined {
  const match = BOUND.exec(version.trim())
  return match && !match[1] ? [Number(match[2]), part(match[3]), part(match[4])] : undefined
}

export function compareVersions(a: Version, b: Version): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]
}

export function formatVersion(version: Version): string {
  return version.join('.')
}

interface Bound {
  /** `>=` allows every later major, the others only the major of `version`. */
  open: boolean
  version: Version
}

/**
 * The lower bound of each `||` alternative of a range, or `undefined` when the range is not one
 * this reads (`catalog:`, `workspace:`, a tag).
 */
function lowerBounds(range: string): Bound[] | undefined {
  const bounds: Bound[] = []
  for (const alternative of range.split('||')) {
    const match = BOUND.exec(alternative.trim().split(/\s+/)[0] ?? '')
    if (!match) return undefined
    bounds.push({
      open: match[1] === '>=',
      version: [Number(match[2]), part(match[3]), part(match[4])],
    })
  }
  return bounds
}

/** The lowest version a range allows, or `undefined` when it is not a range this reads. */
export function rangeFloor(range: string): Version | undefined {
  return lowerBounds(range)
    ?.map(({version}) => version)
    .reduce((lowest, version) => (compareVersions(version, lowest) < 0 ? version : lowest))
}

/**
 * The range for one of the `sanityPackages` in a plugin with the `sanity` peer range `sanityRange`:
 * the same range without prerelease tags, so it has the same floor and allows the same majors.
 */
export function sanityPackageRange(sanityRange: string): string {
  return sanityRange.replace(/(\d)-[\w.-]+/g, '$1')
}

export interface SanityRange {
  /** The lowest Studio v6 version the range allows, `null` when it allows none. */
  v6: Version | null
  allowsV7: boolean
  allowsOlderThanV6: boolean
}

/** What a `sanity` peer range allows, or `undefined` when it is not a range this reads. */
export function readSanityRange(range: string): SanityRange | undefined {
  const bounds = lowerBounds(range)
  if (!bounds) return undefined
  let v6: Version | null = null
  for (const {open, version} of bounds) {
    const lowest: Version | null =
      version[0] === 6 ? version : open && version[0] < 6 ? [6, 0, 0] : null
    if (lowest && (!v6 || compareVersions(lowest, v6) < 0)) v6 = lowest
  }
  return {
    v6,
    allowsV7: bounds.some(({open, version}) => version[0] === 7 || (open && version[0] < 7)),
    allowsOlderThanV6: bounds.some(({version}) => version[0] < 6),
  }
}
