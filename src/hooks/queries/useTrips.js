import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchTrips } from '../../api/trips.api'

export function useTrips({ page, pageSize }) {
  return useQuery({
    queryKey: ['trips', page, pageSize],
    queryFn: ({ signal }) => fetchTrips({ page, pageSize, signal }),
    placeholderData: keepPreviousData,
  })
}
