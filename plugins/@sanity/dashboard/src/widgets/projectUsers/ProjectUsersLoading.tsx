import {Box, Button, Spinner, Stack, Text} from '@sanity/ui'

import {DashboardWidgetContainer} from '../../components/DashboardWidgetContainer'

export function ProjectUsersLoading() {
  return (
    <DashboardWidgetContainer
      header="Project users"
      footer={
        <Button
          style={{width: '100%'}}
          paddingX={2}
          paddingY={4}
          mode="bleed"
          tone="primary"
          text="Manage members"
          as="a"
          loading
        />
      }
    >
      <Box paddingY={5} paddingX={2}>
        <Stack gap={4}>
          <Text align="center" muted size={1}>
            <Spinner />
          </Text>
          <Text align="center" size={1} muted>
            Loading items…
          </Text>
        </Stack>
      </Box>
    </DashboardWidgetContainer>
  )
}
