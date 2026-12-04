import {Box, Button} from '@sanity/ui'
import {ReactNode, useCallback, useState} from 'react'
import {DiffProps, ObjectDiff} from 'sanity'
import {ChangeList} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import usePluginTranslation from '../../hooks/usePluginTranslation'
import {IconManagerType} from '../../types/IconManagerType'

export default function IconDiffChangeList(
  props: DiffProps<ObjectDiff<IconManagerType>>,
): ReactNode {
  const {t} = usePluginTranslation()
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  const onClickDetailsHandler = useCallback(() => {
    setIsDetailsOpen((state) => !state)
  }, [setIsDetailsOpen])

  if (!props.diff.isChanged || (!props.diff.fromValue?.icon && !props.diff.toValue?.icon))
    return null

  return (
    <>
      <Button
        mode='ghost'
        tone='primary'
        text={t(`diff.changes.${isDetailsOpen ? 'hide' : 'show'}.details.cta`)}
        onClick={onClickDetailsHandler}
        style={{cursor: 'pointer'}}
      />
      {isDetailsOpen && (
        <Box marginTop={5}>
          <ChangeList diff={props.diff} schemaType={props.schemaType} />
        </Box>
      )}
    </>
  )
}
