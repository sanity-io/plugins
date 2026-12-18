import type {Dispatch} from '@reduxjs/toolkit'
import type {MutationEvent, SanityClient} from '@sanity/client'
import groq from 'groq'
import {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import type {AssetSourceComponentProps} from 'sanity'

import {inputs} from '../../config/searchFacets'
import {FOLDER_DOCUMENT_NAME, TAG_DOCUMENT_NAME} from '../../constants'
import {assetsActions} from '../../modules/assets'
import {foldersActions} from '../../modules/folders'
import {searchActions} from '../../modules/search'
import {tagsActions} from '../../modules/tags'
import type {RootReducerState} from '../../modules/types'
import type {Asset, Tag} from '../../types'
import {buildExcludeMediaLibraryFragment} from '../../utils/constructFilter'

function getMediaTagNames(schemaType?: AssetSourceComponentProps['schemaType']): string[] {
  const mediaTags = (schemaType?.options as {mediaTags?: string[]} | undefined)?.mediaTags
  if (!mediaTags?.length) return []
  const unique = new Set(
    mediaTags.map((t) => t?.trim()).filter((t): t is string => Boolean(t?.length)),
  )
  return Array.from(unique)
}

function assetsListenQuery(excludeMediaLibraryClause: string): string {
  return groq`*[_type in ["sanity.fileAsset", "sanity.imageAsset"] && !(_id in path("drafts.**"))${excludeMediaLibraryClause}]`
}

const TAGS_LISTEN_QUERY = groq`*[_type == "${TAG_DOCUMENT_NAME}" && !(_id in path("drafts.**"))]`

const FOLDERS_LISTEN_QUERY = groq`*[_type == "${FOLDER_DOCUMENT_NAME}" && !(_id in path("drafts.**"))]`

function createAssetHandler(dispatch: Dispatch) {
  return (update: MutationEvent) => {
    const {documentId, result, transition} = update

    switch (transition) {
      case 'appear':
        dispatch(assetsActions.listenerCreateQueue({asset: result as Asset}))
        break
      case 'disappear':
        dispatch(assetsActions.listenerDeleteQueue({assetId: documentId}))
        break
      case 'update':
        dispatch(assetsActions.listenerUpdateQueue({asset: result as Asset}))
        break
      default:
        break
    }
  }
}

function createTagHandler(dispatch: Dispatch) {
  return (update: MutationEvent) => {
    const {documentId, result, transition} = update

    switch (transition) {
      case 'appear':
        dispatch(tagsActions.listenerCreateQueue({tag: result as Tag}))
        break
      case 'disappear':
        dispatch(tagsActions.listenerDeleteQueue({tagId: documentId}))
        break
      case 'update':
        dispatch(tagsActions.listenerUpdateQueue({tag: result as Tag}))
        break
      default:
        break
    }
  }
}

export function useBrowserInit(
  client: SanityClient,
  schemaType?: AssetSourceComponentProps['schemaType'],
): void {
  const dispatch = useDispatch()
  const tagsByIds = useSelector((state: RootReducerState) => state.tags.byIds)
  const tagsFetchCount = useSelector((state: RootReducerState) => state.tags.fetchCount)
  const showMediaLibraryAssets = useSelector(
    (state: RootReducerState) => state.assets.showMediaLibraryAssets,
  )

  const tagNames = getMediaTagNames(schemaType)
  const hasMediaTags = tagNames.length > 0

  useEffect(() => {
    if (!hasMediaTags) {
      dispatch(searchActions.facetsClear())
    }

    dispatch(tagsActions.fetchRequest())

    // Fetch all folders
    dispatch(foldersActions.fetchRequest())

    const excludeMediaLibraryFragment = buildExcludeMediaLibraryFragment(showMediaLibraryAssets)
    const excludeMediaLibraryClause = excludeMediaLibraryFragment
      ? ` && ${excludeMediaLibraryFragment}`
      : ''

    const assetSubscription = client
      .listen(assetsListenQuery(excludeMediaLibraryClause))
      .subscribe(createAssetHandler(dispatch))

    const tagSubscription = client.listen(TAGS_LISTEN_QUERY).subscribe(createTagHandler(dispatch))

    const folderSubscription = client
      .listen(FOLDERS_LISTEN_QUERY)
      .subscribe(() => dispatch(foldersActions.fetchRequest()))

    return () => {
      assetSubscription.unsubscribe()
      tagSubscription.unsubscribe()
      folderSubscription.unsubscribe()
    }
  }, [client, dispatch, hasMediaTags, showMediaLibraryAssets])

  // When mediaTags are configured, wait for the tag fetch to complete then apply facets.
  // Dispatching clear + add synchronously keeps all actions within assetsSearchEpic's
  // 400ms debounce window, so the browser performs exactly one asset fetch on open.
  useEffect(() => {
    if (!hasMediaTags || tagsFetchCount < 0) return

    const tagFacetInput = inputs.tag
    if (tagFacetInput.type !== 'searchable') return

    const resolvedTags = tagNames
      .map((name) => Object.values(tagsByIds).find((item) => item.tag.name.current === name))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))

    dispatch(searchActions.facetsClear())

    for (const tagItem of resolvedTags) {
      dispatch(
        searchActions.facetsAdd({
          facet: {
            ...tagFacetInput,
            operatorType: 'references',
            value: {label: tagItem.tag.name.current, value: tagItem.tag._id},
          },
        }),
      )
    }
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [tagsFetchCount, hasMediaTags]) // eslint-disable-line react-hooks/exhaustive-deps
}
