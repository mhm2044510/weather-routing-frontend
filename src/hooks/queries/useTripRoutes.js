import { useQuery } from '@tanstack/react-query'
import { fetchTripRoutes } from '../../api/routes.api'

export function useTripRoutes(tripId) {
  return useQuery({
    queryKey: ['trip', tripId, 'routes'],
    queryFn: ({ signal }) => fetchTripRoutes({ tripId, signal }),
    staleTime: Infinity,
  })
}
