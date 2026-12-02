import {globalStyle, style} from '@vanilla-extract/css'

export const dateWithTooltipElementQuery = style({})

const root = dateWithTooltipElementQuery
const sizes = ['small', 'medium', 'large'] as const
// The element query's breakpoint (none, 1 or 2) picks which of the three date formats shows
const visibleSize = [
  {query: '', size: 'small'},
  {query: "[data-eq-min~='1']", size: 'medium'},
  {query: "[data-eq-min~='2']", size: 'large'},
] as const

for (const {query, size: visible} of visibleSize) {
  for (const size of sizes) {
    globalStyle(`${root}${query} .date-${size}`, {display: size === visible ? 'inline' : 'none'})
  }
}
