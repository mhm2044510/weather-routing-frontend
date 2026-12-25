import { useQuery } from '@tanstack/react-query'
import { fetchTripWeather } from '../../api/weather.api'

/** Hourly forecasts of every checkpoint. Large, so only the heatmap loads them. */
export function useTripWeather(tripId) {
  return useQuery({
    queryKey: ['trip', tripId, 'weather'],
    queryFn: ({ signal }) => fetchTripWeather({ tripId, signal }),
    staleTime: Infinity,
  })
}
