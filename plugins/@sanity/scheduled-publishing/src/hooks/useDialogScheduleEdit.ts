import {type TimeZoneScope} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver'

import DialogScheduleEdit from '../components/dialogs/DialogScheduleEdit'
import {type Schedule} from '../types'
import {useDialogVisible} from './useDialogVisibile'

function useDialogScheduleEdit(schedule: Schedule, tzScope: TimeZoneScope) {
  const {visible, show, hide, timeZoneScope} = useDialogVisible(tzScope)

  const dialogProps = {
    onClose: hide,
    schedule,
    visible,
  }

  return {
    DialogScheduleEdit: visible ? DialogScheduleEdit : null,
    dialogProps,
    timeZoneScope,
    dialogScheduleEditShow: show,
    hide,
  }
}

export default useDialogScheduleEdit
