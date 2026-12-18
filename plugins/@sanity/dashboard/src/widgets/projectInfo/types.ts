import {type DashboardWidget} from '../../types'

export interface ProjectInfoProps {
  __experimental_before?: DashboardWidget[]
  data?: ProjectData[]
}

export interface App {
  title: string
  rows?: App[]
  value?: string | {error: string}
}

export interface ProjectData {
  title: string
  category?: string
}

export interface Application {
  id: string
  type: 'studio' | 'coreApp'
  title: string
  isSingleton: boolean
  slug: string | null
  externalUrl: string | null

  // … there are other props here, but we don't really care about them for our use case
}

export interface ApplicationsResponse {
  nextCursor: string | null
  data: Application[]
}
