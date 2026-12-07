import {useMediaIndex, useTheme} from '@sanity/ui'
import {lazy, ReactNode, Suspense} from 'react'
import {ObjectInputProps} from 'sanity'
import {ThemeProvider} from 'styled-components'

import {AppStoreContextProvider} from '../../store/context'
import IconManagerPluginOptions from '../../types/IconManagerPluginOptions'
import {IconManagerType} from '../../types/IconManagerType'

// The input imports Studio internals that may only load lazily
const IconManagerInputComponent = lazy(() => import('./App'))

export default function IconManagerInputComponentWrapper(
  objectInputProps: ObjectInputProps<IconManagerType>,
  pluginOptions: void | IconManagerPluginOptions,
): ReactNode {
  const {sanity: theme} = useTheme()
  const mediaIndex = useMediaIndex()
  return (
    <AppStoreContextProvider>
      <ThemeProvider theme={{...theme, mediaIndex}}>
        <Suspense fallback={null}>
          <IconManagerInputComponent
            objectInputProps={objectInputProps}
            pluginOptions={pluginOptions}
          />
        </Suspense>
      </ThemeProvider>
    </AppStoreContextProvider>
  )
}
