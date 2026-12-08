import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {type Path, type ValidationMarker} from '@sanity/types'
import {type ButtonTone, Text, Box, Flex} from '@sanity/ui'
import {MenuItem} from '@sanity/ui/menu'
import {useCallback} from 'react'

import * as styles from './ValidationListItem.module.css'

const MENU_ITEM_TONES: Record<'error' | 'warning' | 'info', ButtonTone> = {
  error: 'critical',
  warning: 'caution',
  info: 'primary',
}

/**
 * @internal
 */
export interface ValidationListItemProps {
  marker: ValidationMarker
  onClick?: (path?: Path) => void
  path: string
  truncate?: boolean
}

/**
 * @internal
 */
export function ValidationListItem(props: ValidationListItemProps) {
  const {marker, onClick, path, truncate} = props

  const handleClick = useCallback(() => {
    if (onClick) {
      onClick(marker.path)
    }
  }, [marker.path, onClick])

  const menuItemTone = MENU_ITEM_TONES[marker?.level] || undefined
  const message = marker.message ?? marker.item?.message
  const children = (
    <Flex>
      <Box>
        {marker.level === 'error' && (
          <Text size={1} style={{color: 'var(--card-fg-color)'}}>
            <ErrorOutlineIcon />
          </Text>
        )}
        {marker.level === 'warning' && (
          <Text size={1} style={{color: 'var(--card-fg-color)'}}>
            <WarningOutlineIcon />
          </Text>
        )}
        {marker.level === 'info' && (
          <Text size={1} style={{color: 'var(--card-fg-color)'}}>
            <InfoOutlineIcon />
          </Text>
        )}
      </Box>

      <Flex gap={2} flex={1} paddingLeft={3} direction="column">
        {path && (
          <Text
            className={styles.wrappingText}
            size={1}
            weight="semibold"
            as="div"
            style={{color: 'var(--card-fg-color)'}}
          >
            {path}
          </Text>
        )}
        {message && (
          <Text
            className={styles.wrappingText}
            size={1}
            textOverflow={truncate ? 'ellipsis' : undefined}
            as="div"
            style={{color: 'var(--card-muted-fg-color)'}}
          >
            {message}
          </Text>
        )}
      </Flex>
    </Flex>
  )
  return (
    <MenuItem padding={1} onClick={handleClick} radius={2} tone={menuItemTone}>
      <Box padding={2}>{children}</Box>
    </MenuItem>
  )
}
