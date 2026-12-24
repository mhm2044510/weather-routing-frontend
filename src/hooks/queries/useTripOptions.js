import { useInfiniteQuery } from '@tanstack/react-query'
import { fetchTrips } from '../../api/trips.api'

const PAGE_SIZE = 50

/** Saved trips for a dropdown, newest first, loaded page by page. */
export function useTripOptions() {
  return useInfiniteQuery({
    queryKey: ['trips', 'options'],
    queryFn: ({ pageParam, signal }) =>
      fetchTrips({ page: pageParam, pageSize: PAGE_SIZE, signal }),
    initialPageParam: 1,
    getNextPageParam: ({ page, pageSize, totalCount }) =>
      page * pageSize < totalCount ? page + 1 : undefined,
    select: ({ pages }) => pages.flatMap((page) => page.trips),
  })
}
