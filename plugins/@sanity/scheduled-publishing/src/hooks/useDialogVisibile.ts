import {useCallback, useState} from 'react'
import {type TimeZoneScope} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

interface DialogControls {
  show: () => void
  hide: () => void
  timeZoneScope: TimeZoneScope
  visible: boolean
}

export function useDialogVisible(timeZoneScope: TimeZoneScope): DialogControls {
  const [dialogVisible, setDialogVisible] = useState(false)

  const hide = useCallback(() => {
    setDialogVisible(false)
  }, [])
  const show = useCallback(() => {
    setDialogVisible(true)
  }, [])

  return {
    visible: dialogVisible,
    show,
    timeZoneScope,
    hide,
  }
}
