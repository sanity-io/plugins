import {lazy, Suspense} from 'react'

import {ProjectUsersLoading} from './ProjectUsersLoading'

const ProjectUsersImplementation = lazy(() => import('./ProjectUsers.lazy'))

export function ProjectUsers() {
  return (
    <Suspense fallback={<ProjectUsersLoading />}>
      <ProjectUsersImplementation />
    </Suspense>
  )
}
