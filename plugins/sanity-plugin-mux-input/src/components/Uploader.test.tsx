// @vitest-environment jsdom
import {ThemeProvider} from '@sanity/ui'
import {buildTheme} from '@sanity/ui/theme'
import {ToastProvider} from '@sanity/ui/toast'
import {cleanup, fireEvent, render, screen} from '@testing-library/react'
import {lazy, type ReactNode, Suspense} from 'react'
import {NEVER} from 'rxjs'
import type {SanityClient} from 'sanity'
import {afterEach, expect, test, vi} from 'vitest'

import {defaultConfig} from '../_exports'
import {uploadFile} from '../actions/upload'
import type {Secrets} from '../util/types'
import Uploader from './Uploader'

// Studio v7 loads `FormField` the first time it renders, so the first upload dialog suspends.
vi.mock('sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy', () => ({
  FormField: lazy(async () => ({
    default: ({children}: {children: ReactNode}) => <div>{children}</div>,
  })),
}))

vi.mock('../actions/upload', () => ({
  discardUpload: vi.fn(),
  uploadFile: vi.fn(() => NEVER),
  uploadUrl: vi.fn(),
}))

vi.mock('../hooks/useAccessControl', () => ({
  useAccessControl: () => ({hasConfigAccess: false}),
}))

// jsdom doesn't load media, so the Upload button would stay disabled waiting for the metadata.
vi.mock('../hooks/useMediaMetadata', () => ({
  useMediaMetadata: () => ({
    videoAssetMetadata: null,
    setVideoAssetMetadata: () => {},
    isLoadingMetadata: false,
  }),
}))

vi.mock('../hooks/useCanRunRobots', () => ({
  useCanRunRobots: () => false,
}))

vi.mock('../hooks/useRobotsDirectives', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../hooks/useRobotsDirectives')>()),
  useRobotsDirectives: () => ({listing: {status: 'pending'}, reload: () => {}}),
}))

const theme = buildTheme()
const client = {} as unknown as SanityClient
const secrets: Secrets = {
  token: 'token',
  secretKey: 'secret',
  enableSignedUrls: false,
  signingKeyId: null,
  signingKeyPrivate: null,
  drmConfigId: null,
}

/** Picks a file like Chrome and Safari do: resetting the input empties that same `FileList`. */
function pickFile(input: HTMLInputElement, file: File) {
  const files = [file]
  Object.defineProperties(input, {
    files: {configurable: true, get: () => files},
    value: {
      configurable: true,
      get: () => (files.length > 0 ? `C:\\fakepath\\${file.name}` : ''),
      set: () => {
        files.length = 0
      },
    },
  })
  fireEvent.change(input)
}

// jsdom has no matchMedia; @sanity/ui's ThemeProvider queries it.
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
})) as unknown as typeof window.matchMedia

afterEach(() => {
  cleanup()
})

test('uploads the file picked with the Upload button when the dialog suspends', async () => {
  const {container} = render(
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <Suspense fallback="Loading…">
          <Uploader
            asset={null}
            client={client}
            config={defaultConfig}
            dialogState={false}
            needsSetup={false}
            onChange={() => {}}
            onUploadWithDirectives={() => {}}
            secrets={secrets}
            setDialogState={() => {}}
          />
        </Suspense>
      </ToastProvider>
    </ThemeProvider>,
  )
  const file = new File(['video'], 'clip.mp4', {type: 'video/mp4'})

  pickFile(container.querySelector<HTMLInputElement>('input[type="file"]')!, file)

  expect(await screen.findByText('clip.mp4')).toBeTruthy()

  fireEvent.click(screen.getByRole('button', {name: 'Upload'}))

  expect(uploadFile).toHaveBeenCalledWith(expect.objectContaining({file}))
})
