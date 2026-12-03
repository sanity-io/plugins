import {ArrowLeftIcon} from '@sanity/icons/ArrowLeft'
import {Button} from '@sanity/ui'
import {useCallback} from 'react'
import {useDocumentPane} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/structure'

import {aiInspectorId} from '../../../assistInspector/constants'
import {instructionParam} from '../../../types'

export function BackToInstructionListLink() {
  const {openInspector} = useDocumentPane()

  const goBack = useCallback(
    // oxlint-disable-next-line no-unsafe-type-assertion
    () => openInspector(aiInspectorId, {[instructionParam]: undefined as any}),
    [openInspector],
  )

  return (
    <div>
      <Button
        as="a"
        fontSize={1}
        icon={ArrowLeftIcon}
        mode="bleed"
        padding={1}
        gap={2}
        onClick={goBack}
        text="  Instructions"
        textAlign="left"
      />
    </div>
  )
}
