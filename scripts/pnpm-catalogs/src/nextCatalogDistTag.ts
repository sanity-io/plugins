/**
 * The dist-tag every `catalogs.next` entry in `pnpm-workspace.yaml` must be. sanity-io/sanity
 * publishes `next` from its `main`, which carries the Studio v7 prereleases. It does not depend
 * on whether Studio v7 is generally available.
 */
export const NEXT_CATALOG_DIST_TAG = 'next'

/**
 * Whether Studio v7 is generally available. It is: sanity 7.0.0 is published as `latest`. The
 * catalog tests check this against the `sanity` that `dev/test-studio` locks.
 */
export const STUDIO_V7_IS_GENERALLY_AVAILABLE = true
