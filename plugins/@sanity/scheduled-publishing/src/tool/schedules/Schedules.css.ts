import {style} from '@vanilla-extract/css'

export const panel = style({
  // `&&` outranks the width @sanity/ui's Container sets on itself
  selectors: {
    '&&': {
      width: 'auto',
    },
  },
})
