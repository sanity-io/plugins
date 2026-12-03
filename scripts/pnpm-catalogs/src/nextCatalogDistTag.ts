/**
 * The one switch for the `next` catalog in `pnpm-workspace.yaml`.
 *
 * `false` means every entry is the `next-major` dist-tag. Flip this to `true`
 * when Studio v7 is generally available: the catalog must then be the `next`
 * dist-tag. The catalog tests read this constant and name it in their failure.
 */
export const STUDIO_V7_IS_GENERALLY_AVAILABLE = false

/** Dist-tag every `catalogs.next` entry must be. */
export function nextCatalogDistTag(
  studioV7IsGenerallyAvailable: boolean = STUDIO_V7_IS_GENERALLY_AVAILABLE,
): 'next' | 'next-major' {
  return studioV7IsGenerallyAvailable ? 'next' : 'next-major'
}
