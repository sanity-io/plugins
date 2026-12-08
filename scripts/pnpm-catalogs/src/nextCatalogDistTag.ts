/**
 * The dist-tag every `catalogs.next` entry in `pnpm-workspace.yaml` must be. sanity-io/sanity
 * publishes `next` from its `main`, which carries the Studio v7 prereleases. It does not depend
 * on whether Studio v7 is generally available.
 */
export const NEXT_CATALOG_DIST_TAG = 'next'

/**
 * Whether Studio v7 is generally available. It is not: the newest v7 is a 7.0.0 prerelease. The
 * catalog tests check this against the `sanity` that `dev/test-studio` locks, so flip it in the
 * change that locks a v7 past the 7.0.0 prereleases.
 */
export const STUDIO_V7_IS_GENERALLY_AVAILABLE = false
