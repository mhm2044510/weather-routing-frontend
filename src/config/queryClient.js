import { QueryClient } from '@tanstack/react-query'
import { isTemporary } from '../api/apiError'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry once, and only when trying again could help.
      retry: (failures, error) => failures < 1 && isTemporary(error),
      refetchOnWindowFocus: false,
      staleTime: 60_000,
    },
    // Planning saves a trip, so it must never be sent twice by itself.
    mutations: { retry: false },
  },
})
