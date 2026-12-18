import {SettingsView, useSecrets} from '@sanity/studio-secrets'
import {useEffect, useRef, useState} from 'react'
import {type ObjectInputProps, useWorkspace} from 'sanity'
import {clear} from 'suspend-react'

import type {ConfidenceCredentials} from '../types'
import {useConfidenceContext} from './ConfidenceContext'

const namespace = 'confidence'
const pluginConfigKeys = [
  {
    key: 'clientId',
    title: 'API client ID',
    description:
      'Create one in Confidence under Admin → API Clients. New to Confidence? Sign up at app.confidence.spotify.com/signup.',
  },
  {
    key: 'clientSecret',
    title: 'API client secret',
  },
]

export const Secrets = (props: ObjectInputProps) => {
  const {secrets, loading} = useSecrets(namespace) as {
    secrets: Partial<ConfidenceCredentials> | undefined
    loading: boolean
  }
  const {setSecret} = useConfidenceContext()
  const [showSettings, setShowSettings] = useState<boolean>(false)
  const workspace = useWorkspace()
  const credentialsWereMissing = useRef(false)

  useEffect(() => {
    if (loading) return undefined
    if (!secrets?.clientId || !secrets.clientSecret) {
      credentialsWereMissing.current = true
      setSecret(undefined)
      // oxlint-disable-next-line react/set-state-in-effect
      return setShowSettings(true)
    }
    if (credentialsWereMissing.current) {
      // The experiments were fetched without credentials: drop that cached empty list so they load now
      credentialsWereMissing.current = false
      clear([workspace, 'field-level-experiments'])
    }
    setSecret({clientId: secrets.clientId, clientSecret: secrets.clientSecret})
    return setShowSettings(false)
  }, [secrets, loading, setSecret, workspace])

  if (!showSettings) {
    return props.renderDefault(props)
  }
  return (
    <>
      <SettingsView
        title="Confidence API client"
        namespace={namespace}
        keys={pluginConfigKeys}
        onClose={() => {
          setShowSettings(false)
        }}
      />
      {props.renderDefault(props)}
    </>
  )
}
