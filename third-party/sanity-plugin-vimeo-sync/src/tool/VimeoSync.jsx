import {useSecrets} from '@sanity/studio-secrets'
import {Box, Card, Flex, Spinner, Text} from '@sanity/ui'
import {useCallback, useEffect, useRef, useState} from 'react'
import {useClient} from 'sanity'
import {useTranslation} from 'sanity/i18n'

import {namespace} from '../constants'
import {addKeys, setPluginConfig, vimeoFetch} from '../helpers'
import {vimeoSyncLocaleNamespace} from '../i18n'
import {getExistingVideoThumbnails} from '../schema/AnimatedThumbnails/utils'
import {InexistentWarning} from './components/InexistentWarning'
import {MissingTokenBanner} from './components/MissingTokenBanner'
import {SyncActions} from './components/SyncActions'
import {SyncFooter} from './components/SyncFooter'
import {SyncHeader} from './components/SyncHeader'
import {SyncLogs} from './components/SyncLogs'
import {SyncProgress} from './components/SyncProgress'
import {VideoList} from './components/VideoList'

export const VimeoSyncView = (options) => {
  const {t} = useTranslation(vimeoSyncLocaleNamespace)
  const {secrets, loading} = useSecrets(namespace)

  useEffect(() => {
    if (!secrets?.apiKey && !loading) {
      console.error(t('sync.error-missing-token'))
    } else if (secrets?.apiKey) {
      setPluginConfig({
        accessToken: secrets.apiKey,
      })
    }
  }, [secrets, loading, t])

  const {apiKey: vimeoAccessToken} = secrets || {}

  const [inexistent, setInexistent] = useState([])
  const [videosEntry, setVideosEntry] = useState([])
  const [logs, setLogs] = useState([])

  const {folderId} = options
  const [count, setCount] = useState(0)
  const [countPages, setCountPages] = useState(0)
  const [currentVideo, setCurrentVideo] = useState(0)
  const [status, setStatus] = useState({type: 'idle'})

  const client = useClient({apiVersion: '2025-02-07'})
  const vimeoFolderId = folderId || process.env.SANITY_STUDIO_VIMEO_FOLDER_ID

  // Capture console logs - use refs to avoid setState during render
  const pendingLogsRef = useRef([])
  const flushTimeoutRef = useRef(null)
  const logIdRef = useRef(0)

  useEffect(() => {
    const originalLog = console.log
    const originalWarn = console.warn
    const originalError = console.error

    const addLog = (type, ...args) => {
      const message = args
        .map((arg) => (typeof arg === 'object' ? JSON.stringify(arg) : String(arg)))
        .join(' ')

      const timestamp = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })

      pendingLogsRef.current.push({id: logIdRef.current++, type, message, timestamp})

      // Batch updates to avoid setState during render
      if (!flushTimeoutRef.current) {
        flushTimeoutRef.current = setTimeout(() => {
          flushTimeoutRef.current = null
          if (pendingLogsRef.current.length > 0) {
            const newLogs = [...pendingLogsRef.current]
            pendingLogsRef.current = []
            setLogs((prev) => [...prev, ...newLogs])
          }
        }, 0)
      }
    }

    console.log = (...args) => {
      originalLog.apply(console, args)
      addLog('log', ...args)
    }

    console.warn = (...args) => {
      originalWarn.apply(console, args)
      addLog('warn', ...args)
    }

    console.error = (...args) => {
      originalError.apply(console, args)
      addLog('error', ...args)
    }

    return () => {
      console.log = originalLog
      console.warn = originalWarn
      console.error = originalError
      if (flushTimeoutRef.current) {
        clearTimeout(flushTimeoutRef.current)
      }
    }
  }, [])

  const vimeoFetchUrlParams =
    '?fields=uri,modified_time,created_time,name,description,link,pictures,files,width,height,duration&per_page=100'
  const vimeoFetchUrl = vimeoFolderId
    ? `https://api.vimeo.com/me/projects/${vimeoFolderId}/videos${vimeoFetchUrlParams}&include_subfolders=true`
    : `https://api.vimeo.com/me/videos${vimeoFetchUrlParams}`

  const handleSyncFinished = useCallback(
    (entryCount) => {
      setStatus({
        type: 'finished',
        message: t('sync.finished', {
          count: entryCount,
          time: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        }),
      })
    },
    [t],
  )

  async function importVimeo(url, existingIds = null) {
    let nextPage
    let perPage
    let page

    try {
      const res = await vimeoFetch(`https://api.vimeo.com${url}`, {
        headers: {
          Authorization: `Bearer ${vimeoAccessToken}`,
        },
      })
      const apiResponse = await res.json()
      nextPage = apiResponse.paging.next
      page = apiResponse.page
      perPage = apiResponse.per_page

      const transaction = client.transaction()
      const allVideos = apiResponse.data
      const videos = existingIds
        ? allVideos.filter((v) => !existingIds.has(`vimeo-${v.uri.split('/').pop()}`))
        : allVideos

      // Keep concurrency below Vimeo's ~5 req/sec budget so the adaptive
      // backoff in vimeoFetch can absorb bursts without triggering 429s.
      const BATCH_SIZE = 5
      for (let i = 0; i < videos.length; i += BATCH_SIZE) {
        const batch = videos.slice(i, i + BATCH_SIZE)
        const results = await Promise.all(
          batch.map(async (video) => {
            if (!video.files) {
              throw new Error(t('sync.error-missing-files'))
            }

            const videoObject = {
              _id: `vimeo-${video.uri.split('/').pop()}`,
              _type: 'vimeo',
              aspectRatio: video.width / video.height,
              uri: video.uri,
              description: video.description || '',
              duration: video.duration,
              height: video.height,
              link: video.link,
              name: video.name,
              pictures: addKeys(video.pictures?.sizes || []),
              srcset: addKeys(video.files || []),
              width: video.width,
            }

            // Read the editor-managed animatedThumbnails (loopVideo,
            // startTime, duration) from the existing Sanity document so a
            // full re-sync via createOrReplace doesn't wipe them.
            const existingDoc = await client.fetch('*[_id == $id][0]{animatedThumbnails}', {
              id: videoObject._id,
            })
            const existingAnimated = existingDoc?.animatedThumbnails

            const existingThumbnails = await getExistingVideoThumbnails(video.uri)
            const itemsWithKeys = existingThumbnails?.length
              ? existingThumbnails.map((item) => {
                  const sizesWithKey = item.sizes.map((size) => ({
                    ...size,
                    _key: `size-${size.width}`,
                  }))
                  return {
                    ...item,
                    sizes: sizesWithKey,
                    _key: `thumb-${item.clip_uri}`,
                  }
                })
              : null

            if (existingAnimated || itemsWithKeys) {
              // Keep all editor-managed fields (incl. loopVideo) from Sanity,
              // and refresh the Vimeo-generated thumbnails list when available.
              videoObject.animatedThumbnails = {
                ...existingAnimated,
                ...(itemsWithKeys
                  ? {
                      thumbnails: itemsWithKeys,
                      startTime:
                        existingAnimated?.startTime ?? itemsWithKeys[0]?.sizes[0]?.startTime,
                      duration: existingAnimated?.duration ?? itemsWithKeys[0]?.sizes[0]?.duration,
                    }
                  : {}),
              }
            }

            return videoObject
          }),
        )

        results.forEach((videoObject) => {
          transaction.createOrReplace(videoObject)
          videosEntry.push(videoObject)
        })

        setCurrentVideo(Math.min(i + BATCH_SIZE, videos.length) + (page - 1) * perPage)
      }

      await transaction.commit()
      if (nextPage) {
        await importVimeo(nextPage, existingIds)
      } else {
        if (!existingIds) {
          await deleteIncompatibleVimeoDocuments(videosEntry)
        }
        handleSyncFinished(videosEntry.length)
      }
    } catch (error) {
      console.error(t('sync.error-update', {message: error.message}))
      setStatus({type: 'error', message: error.message})
    }
  }

  async function deleteIncompatibleVimeoDocuments(videos) {
    setInexistent([])
    const inexistent = []
    const validIds = new Set(videos.map((v) => v._id))
    const query = '*[_type == "vimeo"] {_id}'

    try {
      const documents = await client.fetch(query)
      const documentsToDelete = documents.filter((document) => !validIds.has(document._id))

      if (documentsToDelete.length === 0) {
        return
      }

      console.log(t('sync.log-removing', {count: documentsToDelete.length}))

      // Transactions are atomic, so a single referenced document would fail
      // the whole batch. Find referenced documents up front and skip them.
      const staleIds = documentsToDelete.map((document) => document._id)
      const referencedIds = new Set(
        await client.fetch('*[_id in $ids && count(*[references(^._id)]) > 0]._id', {
          ids: staleIds,
        }),
      )
      for (const id of referencedIds) {
        console.warn(t('sync.warn-referenced', {id}))
        inexistent.push(id)
      }

      const deletableIds = staleIds.filter((id) => !referencedIds.has(id))
      const DELETE_BATCH_SIZE = 100
      let successCount = 0
      for (let i = 0; i < deletableIds.length; i += DELETE_BATCH_SIZE) {
        const batch = deletableIds.slice(i, i + DELETE_BATCH_SIZE)
        try {
          const transaction = client.transaction()
          batch.forEach((id) => transaction.delete(id))
          await transaction.commit()
          successCount += batch.length
        } catch (batchError) {
          // Fall back to individual deletion so one bad document doesn't block the rest
          console.warn(t('sync.warn-batch-delete', {message: batchError.message}))
          for (const id of batch) {
            try {
              await client.delete(id)
              successCount++
            } catch (e) {
              if (e.message && e.message.includes('cannot be deleted as there are references')) {
                console.warn(t('sync.warn-referenced', {id}))
              } else {
                console.error(t('sync.error-delete', {id, message: e.message}))
              }
              inexistent.push(id)
            }
          }
        }
      }

      if (successCount > 0) {
        console.log(
          t('sync.log-removed', {
            success: successCount,
            total: documentsToDelete.length,
          }),
        )
      }

      setInexistent(inexistent)
    } catch {
      console.error(t('sync.error-cleanup'))
    }
  }

  async function fetchVimeo() {
    setStatus({type: 'loading'})
    setVideosEntry([])
    setLogs([])
    try {
      const res = await vimeoFetch(vimeoFetchUrl, {
        headers: {
          Authorization: `Bearer ${vimeoAccessToken}`,
        },
      })
      const data = await res.json()
      setCount(data.total)
      setCountPages(Math.ceil(data.total / data.per_page))
      console.log(t('sync.log-total', {count: data.total}))
      await importVimeo(data.paging.first)
    } catch (error) {
      console.error(t('sync.error-fetch', {message: error.message}))
      setStatus({type: 'error', message: error.message})
      setCurrentVideo(0)
    }
  }

  async function fetchVimeoNew() {
    setStatus({type: 'loading'})
    setVideosEntry([])
    setLogs([])
    try {
      const existingDocs = await client.fetch('*[_type == "vimeo"] {_id}')
      const existingIds = new Set(existingDocs.map((d) => d._id))

      const res = await vimeoFetch(vimeoFetchUrl, {
        headers: {
          Authorization: `Bearer ${vimeoAccessToken}`,
        },
      })
      const data = await res.json()
      setCount(data.total)
      setCountPages(Math.ceil(data.total / data.per_page))
      const newCount = data.total - existingIds.size
      console.log(
        t('sync.log-new-found', {
          count: Math.max(0, newCount),
          total: data.total,
        }),
      )
      if (existingIds.size > 0) {
        console.log(t('sync.log-new-skipped', {count: existingIds.size}))
      }
      await importVimeo(data.paging.first, existingIds)
    } catch (error) {
      console.error(t('sync.error-fetch', {message: error.message}))
      setStatus({type: 'error', message: error.message})
      setCurrentVideo(0)
    }
  }

  if (loading) {
    return (
      <Card padding={4} tone="default">
        <Flex align="center" gap={3}>
          <Spinner />
          <Text size={2} weight="medium">
            {t('tool.loading')}
          </Text>
        </Flex>
      </Card>
    )
  }

  return (
    <Card
      tone={!vimeoAccessToken || status.type === 'error' ? 'critical' : 'default'}
      height={'stretch'}
      display={'grid'}
      style={{minHeight: '100%', gridTemplateRows: '1fr auto'}}
    >
      <Box>
        <Card borderBottom padding={3} tone={'inherit'}>
          <SyncHeader />
        </Card>

        <Flex direction={'column'} gap={4} paddingX={3} paddingY={4} align={'flex-start'}>
          {!vimeoAccessToken && <MissingTokenBanner />}

          <SyncActions
            status={status}
            onSync={fetchVimeo}
            onSyncNew={fetchVimeoNew}
            disabled={!vimeoAccessToken}
          />

          <InexistentWarning inexistent={inexistent} />
        </Flex>

        {status.type === 'loading' && count && currentVideo ? (
          <SyncProgress count={count} countPages={countPages} currentVideo={currentVideo} />
        ) : null}

        {status.type === 'loading' && <SyncLogs logs={logs} />}

        <VideoList />
      </Box>

      <Card as="footer" padding={3} borderTop>
        <SyncFooter />
      </Card>
    </Card>
  )
}
