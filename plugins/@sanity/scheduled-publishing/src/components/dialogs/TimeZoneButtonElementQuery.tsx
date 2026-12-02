import {ElementQuery} from '@sanity/ui'
import {type ComponentProps} from 'react'

import {timeZoneButtonElementQuery} from './TimeZoneButtonElementQuery.css'

export default function TimeZoneButtonElementQuery(props: ComponentProps<typeof ElementQuery>) {
  const {className, ...rest} = props
  return (
    <ElementQuery
      {...rest}
      className={
        className ? `${timeZoneButtonElementQuery} ${className}` : timeZoneButtonElementQuery
      }
    />
  )
}
