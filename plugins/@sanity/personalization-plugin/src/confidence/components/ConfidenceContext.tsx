import {createContext, useContext, useMemo, useState} from 'react'
import type {ObjectInputProps} from 'sanity'

import type {
  ConfidenceContextProps,
  ConfidenceCredentials,
  ConfidenceFieldLevelConfig,
} from '../types'
import {Secrets} from './Secrets'

export const CONFIDENCE_CONFIG_DEFAULT = {}

const ConfidenceContext = createContext<ConfidenceContextProps>({
  setSecret: () => undefined,
  secret: undefined,
})

export function useConfidenceContext() {
  return useContext(ConfidenceContext)
}

type ConfidenceProps = ObjectInputProps & {
  confidenceFieldPluginConfig: ConfidenceFieldLevelConfig
}

export function ConfidenceProvider(props: ConfidenceProps) {
  const {confidenceFieldPluginConfig} = props
  const [secret, setSecret] = useState<ConfidenceCredentials | undefined>()

  const context = useMemo(
    () => ({...confidenceFieldPluginConfig, secret, setSecret}),
    [confidenceFieldPluginConfig, secret, setSecret],
  )

  return (
    <ConfidenceContext.Provider value={context}>
      <Secrets {...props} />
    </ConfidenceContext.Provider>
  )
}
