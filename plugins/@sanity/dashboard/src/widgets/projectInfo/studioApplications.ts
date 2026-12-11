import {map, type Observable} from 'rxjs'
import {type SanityClient} from 'sanity'

import {type Application, type ApplicationsResponse} from './types'

// The applications API is only served under `vX` for now; dated versions are rejected.
const APPLICATIONS_API_VERSION = 'vX'

export function getStudioUrl(app: Application): string | undefined {
  if (app.externalUrl) return app.externalUrl
  return app.slug ? `https://${app.slug}.sanity.studio` : undefined
}

export function getStudioTitle(app: Application): string {
  const host = app.externalUrl ?? app.slug
  return app.title && app.title !== host ? app.title : 'Studio'
}

export function fetchStudioApplications(
  client: Pick<SanityClient, 'withConfig'>,
  projectId: string,
): Observable<Application[]> {
  return client
    .withConfig({apiVersion: APPLICATIONS_API_VERSION, useProjectHostname: false})
    .observable.request<ApplicationsResponse>({
      url: `/projects/${encodeURIComponent(projectId)}/applications`,
      query: {type: 'studio', legacy: 'only', limit: 'none'},
      tag: 'dashboard.project-info',
    })
    .pipe(
      map(({data}) =>
        data.filter(
          (app) => app.type === 'studio' && !app.isSingleton && getStudioUrl(app) !== undefined,
        ),
      ),
    )
}
