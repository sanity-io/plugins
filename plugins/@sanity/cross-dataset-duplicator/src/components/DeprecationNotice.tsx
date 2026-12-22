import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import {Box, Card, Flex, Stack, Text} from '@sanity/ui'

export function DeprecationNotice() {
  return (
    <Card tone="caution" padding={4} borderBottom>
      <Flex gap={3}>
        <Box>
          <Text size={1}>
            <WarningOutlineIcon />
          </Text>
        </Box>
        <Stack gap={3} flex={1}>
          <Text size={1} weight="semibold">
            This plugin is deprecated
          </Text>
          <Text size={1}>
            It stores an API token in a document in this dataset. Anyone who can read that document
            can use the token.{' '}
            <a
              rel="noopener noreferrer"
              target="_blank"
              href="https://github.com/sanity-io/plugins/blob/main/plugins/@sanity/cross-dataset-duplicator/README.md#migrating-from-this-plugin"
            >
              Revoke the token and migrate
            </a>
          </Text>
        </Stack>
      </Flex>
    </Card>
  )
}
