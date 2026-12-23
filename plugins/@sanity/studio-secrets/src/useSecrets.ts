import {useCallback, useMemo, useState} from 'react'
import {useSyncObservable} from 'react-rx'
import {map, type Observable} from 'rxjs'
import {useClient, useDocumentPreviewStore} from 'sanity'

const type = 'pluginSecrets'

type ObserveDocument = (id: string) => Observable<Record<string, unknown> | undefined>

// Studio v7 exposes `observeDocument` and deprecates `unstable_observeDocument`,
// while Studio v6.27 only exposes `unstable_observeDocument`.
interface CompatDocumentPreviewStore {
  observeDocument?: ObserveDocument
  unstable_observeDocument?: ObserveDocument
}

function observeDocument(
  store: CompatDocumentPreviewStore,
  id: string,
): Observable<Record<string, unknown> | undefined> {
  if (typeof store.observeDocument === 'function') {
    return store.observeDocument(id)
  }
  if (typeof store.unstable_observeDocument === 'function') {
    return store.unstable_observeDocument(id)
  }
  throw new Error('DocumentPreviewStore does not expose observeDocument')
}

/**
 * Return value of `useSecrets`
 * @public
 * @deprecated This package stores secrets in the dataset. Use a Sanity Function with environment variables instead. See the README for how to migrate.
 */
export interface Secrets<T> {
  loading: boolean
  secrets?: T
  storeSecrets: (secrets: T) => void
}

const INITIAL_STATE = {loading: true, secrets: undefined}

/**
 * Reads and stores the secrets in a namespace
 * @public
 * @deprecated This package stores secrets in the dataset. Use a Sanity Function with environment variables instead. See the README for how to migrate.
 */
export function useSecrets<T>(namespace: string): Secrets<T> {
  const [saving, setSaving] = useState(false)

  const client = useClient({apiVersion: '2021-03-01'})
  const documentPreviewStore = useDocumentPreviewStore()
  const id = `secrets.${namespace}`

  const secrets$ = useMemo(
    () =>
      observeDocument(documentPreviewStore, id).pipe(
        map((doc) => ({
          loading: false,
          // oxlint-disable-next-line no-unsafe-type-assertion
          secrets: doc?.['secrets'] as T | undefined,
        })),
      ),
    [id, documentPreviewStore],
  )

  // Kept synchronous: the stream is keyed to the live `namespace` and consumers
  // read `secrets` straight into API clients and form state, so a deferred
  // snapshot could hand them the previous namespace's secrets as `loading: false`
  // or lag a just-saved value behind the store.
  const {loading: readLoading, secrets} = useSyncObservable(secrets$, INITIAL_STATE)

  const storeSecrets = useCallback(
    (updatedSecret: T) => {
      setSaving(true)
      const keysPatch = client.patch(id).set({secrets: updatedSecret})
      void client
        .transaction()
        .createIfNotExists({_id: id, _type: type})
        .patch(keysPatch)
        .commit({visibility: 'async', tag: 'secrets.store'})
        .catch(() => {
          // Non-fatal — the listener will deliver the updated value
        })
        .finally(() => setSaving(false))
    },
    [client, id],
  )

  return {loading: readLoading || saving, secrets, storeSecrets}
}
