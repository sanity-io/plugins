import {CalendarIcon} from '@sanity/icons/Calendar'
import {Inline, Text, Flex} from '@sanity/ui'

interface Props {
  body?: string
  title: string
}

const ToastDescription = (props: Props) => {
  const {body, title} = props
  return (
    <Flex paddingY={1} gap={3} direction="column">
      <Inline gap={2}>
        <CalendarIcon />
        {title && (
          <Text size={2} weight="semibold" as="div">
            {title}
          </Text>
        )}
      </Inline>
      {body && (
        <Text size={1} as="div">
          {body}
        </Text>
      )}
    </Flex>
  )
}

export default ToastDescription
