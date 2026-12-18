import {ErrorOutlineIcon} from '@sanity/icons/ErrorOutline'
import {Card, Inline, Text, Flex} from '@sanity/ui'

interface Props {
  description?: string
  title: string
}

const ErrorCallout = (props: Props) => {
  const {description, title} = props

  return (
    <Card overflow="hidden" padding={4} radius={2} shadow={1} tone="critical">
      <Flex align="center" gap={4}>
        <Text size={2}>
          <ErrorOutlineIcon />
        </Text>
        <Inline gap={2}>
          <Text size={1} weight="semibold" as="div">
            {title}
          </Text>
          {description && (
            <Text size={1} as="div">
              {description}
            </Text>
          )}
        </Inline>
      </Flex>
    </Card>
  )
}

export default ErrorCallout
