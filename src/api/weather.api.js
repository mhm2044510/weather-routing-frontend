import api from './axiosInstance'

export async function fetchTripWeather({ tripId, signal }) {
  const { data } = await api.get(`/api/trips/${tripId}/weather/`, { signal })
  return data
}
