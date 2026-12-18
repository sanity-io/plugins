import {useContext, useEffect, useState} from 'react'
import {useFormCallbacks} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import {PortableTextMemberItemsContext} from 'sanity/_singletons'

/**
 * Opens a just-inserted block's editing UI (dialog/popover per the member's
 * config) once its member item mounts. An insert lands synchronously, but the
 * member item only exists on a later render — so callers schedule the key and
 * the effect opens it when it appears.
 *
 * Together with memberSchemaTypes.ts, this module is one of exactly two
 * importers of `sanity/_singletons` in this plugin: the subpath is internal
 * with no stability guarantee, so each dependency stays quarantined where it
 * can be swapped for a public API in one place. Consumers that need to react
 * to inserts without this internal should use the `onInsert` seam on the
 * plugin components instead.
 */
export function useOpenBlockOnInsert(): (blockKey: string) => void {
  const memberItems = useContext(PortableTextMemberItemsContext)
  const {onPathOpen, onSetPathCollapsed} = useFormCallbacks()
  const [pendingKey, setPendingKey] = useState<null | string>(null)

  useEffect(() => {
    if (!pendingKey) return
    const item = memberItems.find((m) => m.member.key === pendingKey)
    if (item) {
      onPathOpen(item.member.item.path)
      onSetPathCollapsed(item.member.item.path, false)
      // oxlint-disable-next-line react/set-state-in-effect
      setPendingKey(null)
    }
  }, [memberItems, onPathOpen, onSetPathCollapsed, pendingKey])

  // Stable identity: callers hold this in effect dependency arrays, so it must
  // keep a constant reference, which a state setter guarantees.
  return setPendingKey
}
