import { useMutation, useQueryClient } from '@tanstack/react-query'
import { planTrip } from '../../api/trips.api'

export function usePlanTrip() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: planTrip,
    // Also after a failure: a request that timed out may still have saved a trip.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['trips'] }),
  })
}
