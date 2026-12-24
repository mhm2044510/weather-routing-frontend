import { useQuery } from '@tanstack/react-query'
import { fetchTrip } from '../../api/trips.api'

// A saved trip never changes, so it is fetched only once.
export function useTrip(tripId) {
  return useQuery({
    queryKey: ['trip', tripId],
    queryFn: ({ signal }) => fetchTrip({ tripId, signal }),
    enabled: Boolean(tripId),
    staleTime: Infinity,
  })
}
