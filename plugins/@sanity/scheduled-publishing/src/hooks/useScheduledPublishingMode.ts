import {type SanityClient} from '@sanity/client'
import {useMemo} from 'react'
import {type Observable, of, throwError} from 'rxjs'
import {catchError, map, shareReplay, timeout} from 'rxjs/operators'
import {useClient} from 'sanity'
import {DEFAULT_STUDIO_CLIENT_OPTIONS} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

import {type ScheduledPublishingMode} from '../core/types'

/** A `/features` request that has not answered after this long counts as failed */
const FEATURES_TIMEOUT = 10_000

const FEATURE_KEY = 'scheduledPublishing'

const cachedFeatureRequest = new Map<string, Observable<string[]>>()

function getFeatures(client: SanityClient): Observable<string[]> {
  const cacheKey = client.config().projectId ?? ''
  let features = cachedFeatureRequest.get(cacheKey)
  if (!features) {
    features = client.observable.request<string[]>({url: '/features', tag: 'features'}).pipe(
      timeout({
        first: FEATURES_TIMEOUT,
        with: () =>
          throwError(
            () =>
              new Error(
                `Timed out after ${FEATURES_TIMEOUT / 1000}s waiting for the project's feature list (/features)`,
              ),
          ),
      }),
      // A failed request is not cached, so the next feature check asks again
      catchError((error: unknown) => {
        cachedFeatureRequest.delete(cacheKey)
        return throwError(() => error)
      }),
      shareReplay(),
    )
    cachedFeatureRequest.set(cacheKey, features)
  }
  return features
}

/**
 * The project's scheduled publishing mode, as an observable of the settled answer for
 * `useObservablePromise` and `use()`: `'default'` when the plan has the feature, `'upsell'` when
 * it does not, and `null` when the feature check failed. Never errors. Stable identity for the
 * life of the component.
 */
export function useScheduledPublishingModeObservable(): Observable<ScheduledPublishingMode> {
  const client = useClient(DEFAULT_STUDIO_CLIENT_OPTIONS)
  return useMemo(
    () =>
      getFeatures(client).pipe(
        map((features): ScheduledPublishingMode =>
          features.includes(FEATURE_KEY) ? 'default' : 'upsell',
        ),
        catchError(() => of<ScheduledPublishingMode>(null)),
      ),
    [client],
  )
}
