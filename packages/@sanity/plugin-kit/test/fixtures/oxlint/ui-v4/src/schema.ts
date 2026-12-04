import type {Theme} from '@sanity/ui'

export const schema = {name: 'example'} satisfies Partial<Record<keyof Theme, unknown>>
