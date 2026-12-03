import {type SanityClient} from '@sanity/client'
import {useMemo} from 'react'
import {useClient} from 'sanity'

import {type Schedule} from '../types'

export function useScheduleApi(): ReturnType<typeof createScheduleApi> {
  const client = useClient({apiVersion: '2022-09-01'})
  return useMemo(() => createScheduleApi(client), [client])
}

function createScheduleApi(client: SanityClient) {
  const {dataset, projectId} = client.config()
  function _create({date, documentId}: {date: string; documentId: string}) {
    // Round date to nearest second (mutate)
    const roundedDate = new Date(date)
    roundedDate.setSeconds(0)
    roundedDate.setMilliseconds(0)

    return client.request<Schedule>({
      body: {
        documents: [{documentId}],
        executeAt: roundedDate,
        name: roundedDate,
      },
      method: 'POST',
      url: `/schedules/${projectId}/${dataset}`,
    })
  }

  function _delete({scheduleId}: {scheduleId: string}) {
    return client.request<void>({
      method: 'DELETE',
      url: `/schedules/${projectId}/${dataset}/${scheduleId}`,
    })
  }

  function _deleteMultiple({scheduleIds}: {scheduleIds: string[]}) {
    const requests = scheduleIds.map((scheduleId) => _delete({scheduleId}))
    return Promise.allSettled(requests)
  }

  function _publish({scheduleId}: {scheduleId: string}) {
    return client.request<{transactionId: string}>({
      method: 'POST',
      url: `/schedules/${projectId}/${dataset}/${scheduleId}/publish`,
    })
  }

  function _update({
    documentSchedule,
    scheduleId,
  }: {
    documentSchedule: Partial<Schedule>
    scheduleId: string
  }) {
    return client.request<{transactionId: string}>({
      body: documentSchedule,
      method: 'PATCH',
      url: `/schedules/${projectId}/${dataset}/${scheduleId}`,
    })
  }

  return {
    create: _create,
    delete: _delete,
    deleteMultiple: _deleteMultiple,
    publish: _publish,
    update: _update,
  }
}
