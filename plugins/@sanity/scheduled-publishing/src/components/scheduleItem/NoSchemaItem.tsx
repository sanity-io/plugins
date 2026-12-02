import {red} from '@sanity/color'
import {UnknownIcon} from '@sanity/icons/Unknown'
import {type DocumentPairPermissionsListener} from 'sanity'
import {SanityDefaultPreview} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {type Schedule} from '../../types'
import {FallbackContextMenu} from '../scheduleContextMenu/FallbackContextMenu'
import PreviewWrapper from './PreviewWrapper'

const NoSchemaItem = ({
  schedule,
  validationListener,
}: {
  schedule: Schedule
  validationListener: DocumentPairPermissionsListener
}) => {
  return (
    <PreviewWrapper
      contextMenu={<FallbackContextMenu schedule={schedule} />}
      schedule={schedule}
      useElementQueries
      validationListener={validationListener}
    >
      <SanityDefaultPreview
        icon={UnknownIcon}
        layout="default"
        subtitle={<em>It may have been deleted</em>}
        title={<em style={{color: red[600].hex}}>Document not found</em>}
      />
    </PreviewWrapper>
  )
}

export default NoSchemaItem
