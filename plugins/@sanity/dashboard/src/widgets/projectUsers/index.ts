import {type LayoutConfig, type DashboardWidget} from '../../types'
import {ProjectUsers} from './lazyComponents'

export function projectUsersWidget(config?: {layout?: LayoutConfig}): DashboardWidget {
  return {
    name: 'project-users',
    component: ProjectUsers,
    layout: config?.layout,
  }
}
