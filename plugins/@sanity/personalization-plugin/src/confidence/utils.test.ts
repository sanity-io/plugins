import {describe, expect, test, vi} from 'vitest'

import type {ConfidenceFlag} from './types'
import {getAccessToken, listFlags, shortName, toExperiments} from './utils'

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {status, headers: {'Content-Type': 'application/json'}})

const flag = (overrides: Partial<ConfidenceFlag> = {}): ConfidenceFlag => ({
  name: 'flags/hero-test',
  displayName: 'Hero test',
  state: 'ACTIVE',
  clients: ['clients/web'],
  labels: {team: 'marketing'},
  variants: [
    {name: 'flags/hero-test/variants/control'},
    {name: 'flags/hero-test/variants/treatment'},
  ],
  ...overrides,
})

describe('shortName', () => {
  test('returns the last segment of a resource name', () => {
    expect(shortName('flags/hero-test/variants/treatment')).toBe('treatment')
    expect(shortName('flags/hero-test')).toBe('hero-test')
    expect(shortName('hero-test')).toBe('hero-test')
  })
})

describe('toExperiments', () => {
  test('maps flags and variants to short names', () => {
    expect(toExperiments([flag()], {})).toEqual([
      {
        id: 'hero-test',
        label: 'Hero test',
        variants: [
          {id: 'control', label: 'control'},
          {id: 'treatment', label: 'treatment'},
        ],
      },
    ])
  })

  test('falls back to the flag id when there is no display name', () => {
    expect(toExperiments([flag({displayName: ''})], {})[0]?.label).toBe('hero-test')
  })

  test('drops archived flags and flags without variants', () => {
    const flags = [
      flag({name: 'flags/archived', state: 'ARCHIVED'}),
      flag({name: 'flags/empty', variants: []}),
      flag(),
    ]
    expect(toExperiments(flags, {}).map((e) => e.id)).toEqual(['hero-test'])
  })

  test('filters by Confidence client, with or without the clients/ prefix', () => {
    const flags = [flag(), flag({name: 'flags/ios-only', clients: ['clients/ios']})]
    expect(toExperiments(flags, {confidenceClient: 'web'}).map((e) => e.id)).toEqual(['hero-test'])
    expect(toExperiments(flags, {confidenceClient: 'clients/ios'}).map((e) => e.id)).toEqual([
      'ios-only',
    ])
  })

  test('filters by labels', () => {
    const flags = [flag(), flag({name: 'flags/other', labels: {team: 'growth'}})]
    expect(toExperiments(flags, {labels: {team: 'growth'}}).map((e) => e.id)).toEqual(['other'])
  })
})

describe('getAccessToken', () => {
  test('exchanges client credentials and caches the token until it expires', async () => {
    const fetchFn = vi.fn(async () => jsonResponse({accessToken: 'token-1', expiresIn: '3600'}))
    const credentials = {clientId: 'cache-test', clientSecret: 'secret'}

    expect(await getAccessToken(credentials, fetchFn, 0)).toBe('token-1')
    expect(await getAccessToken(credentials, fetchFn, 60_000)).toBe('token-1')
    expect(fetchFn).toHaveBeenCalledTimes(1)
    expect(fetchFn).toHaveBeenCalledWith('https://iam.confidence.dev/v1/oauth/token', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        grantType: 'client_credentials',
        clientId: 'cache-test',
        clientSecret: 'secret',
      }),
    })

    await getAccessToken(credentials, fetchFn, 3_600_000)
    expect(fetchFn).toHaveBeenCalledTimes(2)
  })

  test('throws when the token request fails', async () => {
    const fetchFn = vi.fn(async () => jsonResponse({}, 401))
    await expect(
      getAccessToken({clientId: 'failing', clientSecret: 'wrong'}, fetchFn, 0),
    ).rejects.toThrow('status 401')
  })
})

describe('listFlags', () => {
  test('follows page tokens against the regional host', async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({flags: [flag()], nextPageToken: 'page-2'}))
      .mockResolvedValueOnce(jsonResponse({flags: [flag({name: 'flags/second'})]}))

    const flags = await listFlags({accessToken: 'token', region: 'us'}, fetchFn)

    expect(flags.map((f) => f.name)).toEqual(['flags/hero-test', 'flags/second'])
    const [firstUrl, firstInit] = fetchFn.mock.calls[0] as [URL, RequestInit]
    const [secondUrl] = fetchFn.mock.calls[1] as [URL]
    expect(firstUrl.toString()).toBe('https://flags.us.confidence.dev/v1/flags?pageSize=100')
    expect(firstInit.headers).toEqual({Authorization: 'Bearer token'})
    expect(secondUrl.searchParams.get('pageToken')).toBe('page-2')
  })

  test('throws when a page request fails', async () => {
    const fetchFn = vi.fn(async () => jsonResponse({}, 403))
    await expect(listFlags({accessToken: 'token', region: 'eu'}, fetchFn)).rejects.toThrow(
      'status 403',
    )
  })
})
