import { useQuery } from '@tanstack/react-query'
import { fetchTripCheckpoints } from '../../api/checkpoints.api'

export function useTripCheckpoints(tripId) {
  return useQuery({
    queryKey: ['trip', tripId, 'checkpoints'],
    queryFn: ({ signal }) => fetchTripCheckpoints({ tripId, signal }),
    staleTime: Infinity,
  })
}
