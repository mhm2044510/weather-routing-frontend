import { useQuery } from '@tanstack/react-query'
import { fetchStates } from '../../api/locations.api'

export function useStates() {
  return useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
    staleTime: Infinity, // the list is fixed in the backend
  })
}
