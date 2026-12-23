import {Button, Card, Dialog, Stack, Text, TextInput} from '@sanity/ui'
import {
  type ChangeEvent,
  type Dispatch,
  type ReactElement,
  type SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react'

import {useSecrets} from './useSecrets'

/**
 * A secret that can be edited in `SettingsView`
 * @public
 * @deprecated This package stores secrets in the dataset. Use a Sanity Function with environment variables instead. See the README for how to migrate.
 */
export type SettingsKey = {
  key: string
  title: string
  description?: string
}

/**
 * Props for `SettingsView`
 * @public
 * @deprecated This package stores secrets in the dataset. Use a Sanity Function with environment variables instead. See the README for how to migrate.
 */
export type SettingsViewProps = {
  title: string
  namespace: string
  keys: SettingsKey[]
  onClose: () => void
}

/**
 * Dialog for editing the secrets in a namespace
 * @public
 * @deprecated This package stores secrets in the dataset. Use a Sanity Function with environment variables instead. See the README for how to migrate.
 */
export const SettingsView = ({
  namespace,
  keys,
  onClose,
  // oxlint-disable-next-line no-useless-default-assignment
  title = 'Configure',
}: SettingsViewProps): ReactElement => {
  const {loading, secrets, storeSecrets} = useSecrets<Record<string, any>>(namespace)
  const [newSecrets, setNewSecrets] = useState<Record<string, any>>({})

  // Sync async-loaded secrets into form state. This is a legitimate
  // useEffect for external data sync, not a cascading render issue.
  // See: https://github.com/facebook/react/issues/34743
  useEffect(() => {
    if (secrets) {
      // oxlint-disable-next-line react/set-state-in-effect
      setNewSecrets(secrets)
    }
  }, [secrets])

  const onClick = useCallback(() => storeSecrets(newSecrets), [storeSecrets, newSecrets])

  return (
    <Dialog animate id="studio-secrets-settings" onClose={onClose} header={title}>
      <Card padding={3}>
        <Stack gap={3}>
          {keys.map((keyEntry) => (
            <SettingsKeyEntry
              key={keyEntry.key}
              keyEntry={keyEntry}
              loading={loading}
              newSecrets={newSecrets}
              setNewSecrets={setNewSecrets}
            />
          ))}
          <Button
            disabled={loading}
            onClick={onClick}
            text={loading ? 'Loading…' : 'Save'}
            tone="positive"
          />
        </Stack>
      </Card>
    </Dialog>
  )
}

interface SettingsKeyProps {
  loading: boolean
  newSecrets: Record<string, any>
  setNewSecrets: Dispatch<SetStateAction<Record<string, any>>>
  keyEntry: SettingsKey
}

function SettingsKeyEntry({loading, setNewSecrets, newSecrets, keyEntry}: SettingsKeyProps) {
  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const target = event.currentTarget
      const {value} = target
      setNewSecrets((prevState) => {
        const newState = {...prevState}
        newState[keyEntry.key] = value
        return newState
      })
    },
    [keyEntry, setNewSecrets],
  )

  const inputId = `studio-secrets-${keyEntry.key}`
  const descriptionId = `${inputId}-description`

  return (
    <Stack gap={2}>
      <Text as="label" htmlFor={inputId} weight="semibold" size={1}>
        {keyEntry.title}
      </Text>
      {keyEntry.description && (
        <Text id={descriptionId} muted size={1}>
          {keyEntry.description}
        </Text>
      )}
      <TextInput
        disabled={loading}
        id={inputId}
        aria-describedby={keyEntry.description ? descriptionId : undefined}
        onChange={onChange}
        value={newSecrets[keyEntry.key] ?? ''}
      />
    </Stack>
  )
}
