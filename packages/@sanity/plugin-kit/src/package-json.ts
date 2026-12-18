import {readFileSync} from 'node:fs'
import path from 'node:path'

import type {PackageJson} from './actions/verify/types'

export interface NearestPackageJson {
  dir: string
  json: PackageJson
}

const cache = new Map<string, NearestPackageJson | null>()

/** The `package.json` closest to `filename`, walking up from its directory. */
export function findPackageJson(filename: string): NearestPackageJson | null {
  return lookup(path.dirname(filename))
}

function lookup(dir: string): NearestPackageJson | null {
  const cached = cache.get(dir)
  if (cached !== undefined) return cached

  let found: NearestPackageJson | null
  try {
    found = {dir, json: JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'))}
  } catch {
    const parent = path.dirname(dir)
    found = parent === dir ? null : lookup(parent)
  }
  cache.set(dir, found)
  return found
}
