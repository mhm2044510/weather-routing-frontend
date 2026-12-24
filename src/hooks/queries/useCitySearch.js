import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { searchCities } from '../../api/locations.api'

export const MIN_CITY_LETTERS = 2

export function useCitySearch({ state, search }) {
  return useQuery({
    queryKey: ['cities', state, search.toLowerCase()],
    queryFn: ({ signal }) => searchCities({ state, search, signal }),
    enabled: Boolean(state) && search.length >= MIN_CITY_LETTERS,
    staleTime: 60 * 60_000,
    // Keep showing results while typing, but never those of another state.
    placeholderData: (previous, query) =>
      query?.queryKey[1] === state ? keepPreviousData(previous) : undefined,
  })
}
