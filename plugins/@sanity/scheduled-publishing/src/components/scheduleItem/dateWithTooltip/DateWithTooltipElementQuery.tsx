import {ElementQuery} from '@sanity/ui'
import {type ComponentProps} from 'react'

import {dateWithTooltipElementQuery} from './DateWithTooltipElementQuery.css'

export default function DateWithTooltipElementQuery(props: ComponentProps<typeof ElementQuery>) {
  const {className, ...rest} = props
  return (
    <ElementQuery
      {...rest}
      className={
        className ? `${dateWithTooltipElementQuery} ${className}` : dateWithTooltipElementQuery
      }
    />
  )
}
