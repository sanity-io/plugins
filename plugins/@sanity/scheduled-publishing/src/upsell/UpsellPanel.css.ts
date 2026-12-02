import {style, styleVariants} from '@vanilla-extract/css'

// `@sanity/ui`'s second media breakpoint in the default Studio theme, where a horizontal panel
// switches from stacked to side by side (its `flexDirection` is `['column', 'column', 'row']`)
const HORIZONTAL_BREAKPOINT = 'screen and (min-width: 600px)'

const image = style({
  objectFit: 'cover',
  width: '100%',
  height: '180px',
})

export const imageLayout = styleVariants({
  vertical: [image],
  horizontal: [
    image,
    {
      '@media': {
        [HORIZONTAL_BREAKPOINT]: {
          width: '50%',
          height: 'auto',
        },
      },
    },
  ],
})

export const descriptionRoot = style({
  margin: 'auto 0',
})
