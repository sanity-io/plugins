import {ReactNode} from 'react'
import {ChangeIndicatorProps} from 'sanity'
import {ChangeIndicator} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'

import {StyledChangeIndicatorWrapper} from '../../style'

export default function ChangeIndicatorWrapper(props: ChangeIndicatorProps): ReactNode {
  return (
    <StyledChangeIndicatorWrapper>
      <ChangeIndicator
        path={props.path}
        isChanged={props.isChanged}
        hasFocus={props.hasFocus}
        withHoverEffect={props.withHoverEffect}
      />
    </StyledChangeIndicatorWrapper>
  )
}
