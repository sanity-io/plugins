import {DocumentIcon} from '@sanity/icons/Document'
import {scheduledPublishing} from '@sanity/scheduled-publishing'
import {definePlugin, defineType} from 'sanity'

const postType = defineType({
  type: 'document',
  icon: DocumentIcon,
  name: 'scheduledPublishingPost',
  title: 'Post',
  fields: [
    {type: 'string', name: 'title', title: 'Title'},
    {type: 'array', of: [{type: 'block'}], name: 'body', title: 'Body'},
  ],
})

export const scheduledPublishingExample = definePlugin(() => ({
  schema: {types: [postType]},
  plugins: [scheduledPublishing({inputDateTimeFormat: 'MM/dd/yyyy h:mm a'})],
}))
