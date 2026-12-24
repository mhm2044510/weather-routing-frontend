import { useStates } from '../queries/useStates'

/** Whether the backend answers, judged by the states request the form needs anyway. */
export function useBackendStatus() {
  const { data, error, isFetching, refetch } = useStates()
  return {
    status: isFetching ? 'checking' : error ? 'failed' : 'connected',
    stateCount: data?.length ?? 0,
    error,
    retry: refetch,
  }
}
