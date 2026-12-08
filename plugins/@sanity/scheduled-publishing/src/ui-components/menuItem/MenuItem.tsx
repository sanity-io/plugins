import {Badge, Text, Flex, Box} from '@sanity/ui'
import {MenuItem as UIMenuItem, type MenuItemProps as UIMenuItemProps} from '@sanity/ui/menu'
import {type ComponentType, type ElementType, type ReactNode, useMemo} from 'react'

import {Tooltip, type TooltipProps} from '../tooltip/Tooltip'

import * as styles from './MenuItem.module.css'

const FONT_SIZE = 1
const SUBTITLE_FONT_SIZE = 0

export type MenuItemProps<E extends ElementType = 'button'> = Omit<
  UIMenuItemProps<E>,
  'children' | 'hotkeys' | 'icon' | 'iconRight' | 'text'
> & {
  badgeText?: string
  /**
   * Usage of `children` is not supported, import `MenuItem` from `@sanity/ui` instead.
   */
  children?: undefined
  disabled?: boolean
  icon?: ComponentType
  iconRight?: ComponentType
  /**
   * Previews should be 25x25.
   */
  preview?: ReactNode
  /**
   * Optional render callback which receives menu item content.
   */
  renderMenuItem?: (menuItemContent: React.JSX.Element) => ReactNode
  text?: string
  tooltipProps?: TooltipProps | null
  /**
   * Optional subtitle prop for the menu item.
   * While not recommended, it is utilized for the workspace menu button.
   */
  __unstable_subtitle?: string
  /**
   * An optional property to adjust spacing in the preview between the icon and the text.
   * Not recommended, but is applied to the workspace menu button..
   */
  __unstable_space?: number
}

/**
 * Customized Sanity UI <MenuItem> that restricts usage of `children` to encourage simple,
 * single line menu items.
 *
 * The workspace menu button needed a subtitle - hence, the StudioUI MenuIten now takes a subtitle prop.
 * This is only an escape hatch for the workspace menu button and is not recommended for general use.
 *
 * It also accepts a prop to attach tooltips as well as custom badges too.
 */
export function MenuItem<E extends ElementType = 'button'>({
  ref,
  badgeText,
  children: childrenProp,
  disabled,
  icon: IconComponent,
  iconRight: IconRightComponent,
  preview = null,
  renderMenuItem,
  text,
  tooltipProps,
  __unstable_subtitle,
  __unstable_space,
  ...rest
}: MenuItemProps<E>) {
  const menuItemContent = useMemo(() => {
    return (
      <Flex align="center" gap={2}>
        {preview && (
          <Box
            className={styles.previewWrapper}
            style={{opacity: disabled ? 0.25 : undefined}}
            paddingRight={__unstable_space ? 1 : 0}
          >
            <Flex align="center" height="fill" justify="center">
              {preview}
            </Flex>
          </Box>
        )}
        {IconComponent && (
          <Box paddingRight={1}>
            <Text size={FONT_SIZE}>
              <IconComponent />
            </Text>
          </Box>
        )}
        {text && (
          <Flex flex={1} gap={__unstable_subtitle ? 1 : 2} direction="column">
            <Text
              size={FONT_SIZE}
              textOverflow="ellipsis"
              weight="medium"
              as="div"
              style={{color: 'var(--card-fg-color)'}}
            >
              {text}
            </Text>
            {__unstable_subtitle && (
              <Text
                className={styles.subtitleText}
                size={SUBTITLE_FONT_SIZE}
                textOverflow="ellipsis"
                weight="medium"
                muted
                as="div"
                style={{color: 'var(--card-muted-fg-color)'}}
              >
                {__unstable_subtitle}
              </Text>
            )}
          </Flex>
        )}
        {(badgeText || IconRightComponent) && (
          <Flex align="center" gap={3} marginLeft={3}>
            {badgeText && (
              <Badge fontSize={0} style={{marginTop: -4, marginBottom: -4}}>
                {badgeText}
              </Badge>
            )}

            {IconRightComponent && (
              <Text size={FONT_SIZE}>
                <IconRightComponent />
              </Text>
            )}
          </Flex>
        )}
      </Flex>
    )
  }, [
    preview,
    disabled,
    __unstable_space,
    IconComponent,
    text,
    __unstable_subtitle,
    badgeText,
    IconRightComponent,
  ])

  const children = (
    <UIMenuItem
      disabled={disabled}
      paddingLeft={preview ? 1 : 3}
      paddingRight={3}
      paddingY={preview ? 1 : 3}
      ref={ref}
      // UIMenuItem is not invoked with E, so forwarded `as` props need a wide cast.
      // oxlint-disable-next-line typescript/no-unnecessary-type-assertion -- the type check needs it
      {...(rest as UIMenuItemProps)}
    >
      {typeof childrenProp === 'undefined' && typeof renderMenuItem === 'function'
        ? renderMenuItem(menuItemContent)
        : menuItemContent}
    </UIMenuItem>
  )

  if (tooltipProps) {
    return (
      <Tooltip content={tooltipProps?.content} portal {...tooltipProps}>
        {/* This div is needed to make the tooltip work in disabled menu items */}
        <div>{children}</div>
      </Tooltip>
    )
  }

  return children
}
