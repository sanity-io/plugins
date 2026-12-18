import {ElementQuery} from '@sanity/ui'
import {type ComponentProps} from 'react'

import * as styles from './DateWithTooltipElementQuery.module.css'

export default function DateWithTooltipElementQuery(props: ComponentProps<typeof ElementQuery>) {
  const {className, ...rest} = props
  return (
    <ElementQuery {...rest} className={className ? `${styles.root} ${className}` : styles.root} />
  )
}
