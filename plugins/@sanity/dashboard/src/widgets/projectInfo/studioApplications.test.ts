import {firstValueFrom, of, throwError} from 'rxjs'
import {describe, expect, it, vi} from 'vitest'

import {fetchStudioApplications, getStudioTitle, getStudioUrl} from './studioApplications'
import {type Application} from './types'

const studio = (overrides: Partial<Application> = {}): Application => ({
  id: 'app-1',
  type: 'studio',
  title: 'My studio',
  isSingleton: false,
  slug: 'my-studio',
  externalUrl: null,
  ...overrides,
})

function setup(data: Application[], error?: unknown) {
  const request = vi.fn(() => (error ? throwError(() => error) : of({nextCursor: null, data})))
  const withConfig = vi.fn(() => ({observable: {request}}))
  // oxlint-disable-next-line typescript-eslint/no-unsafe-type-assertion -- minimal fake of the client
  const client = {withConfig} as never

  return {client, request, withConfig}
}

describe('fetchStudioApplications', () => {
  it('should request the legacy studios of the project and keep those with a host', async () => {
    const {client, request} = setup([
      studio(),
      studio({id: 'singleton', isSingleton: true}),
      studio({id: 'no-host', slug: null}),
      studio({id: 'core-app', type: 'coreApp'}),
    ])

    const result = await firstValueFrom(fetchStudioApplications(client, 'abc123'))

    expect(result.map((app) => app.id)).toEqual(['app-1'])
    expect(request).toHaveBeenCalledWith({
      url: '/projects/abc123/applications',
      query: {type: 'studio', legacy: 'only', limit: 'none'},
      tag: 'dashboard.project-info',
    })
  })

  it('should request applications with the vX api version and no project hostname', async () => {
    const {client, withConfig} = setup([])

    await firstValueFrom(fetchStudioApplications(client, 'abc123'))

    expect(withConfig).toHaveBeenCalledWith({apiVersion: 'vX', useProjectHostname: false})
  })

  it('should surface other errors', async () => {
    const {client} = setup([], new Error('boom'))

    await expect(firstValueFrom(fetchStudioApplications(client, 'abc123'))).rejects.toThrow('boom')
  })
})

describe('getStudioUrl', () => {
  it('should build a sanity.studio url for an internal studio', () => {
    expect(getStudioUrl(studio())).toBe('https://my-studio.sanity.studio')
  })

  it('should use the external url as is', () => {
    expect(getStudioUrl(studio({slug: null, externalUrl: 'https://studio.example.com'}))).toBe(
      'https://studio.example.com',
    )
  })
})

describe('getStudioTitle', () => {
  it('should use the title', () => {
    expect(getStudioTitle(studio())).toBe('My studio')
  })

  it('should fall back to Studio when the title is the host', () => {
    expect(getStudioTitle(studio({title: 'my-studio'}))).toBe('Studio')
  })

  it('should fall back to Studio when the title is empty', () => {
    expect(getStudioTitle(studio({title: ''}))).toBe('Studio')
  })
})
