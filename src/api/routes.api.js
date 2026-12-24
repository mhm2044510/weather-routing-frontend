import api from './axiosInstance'

export async function fetchTripRoutes({ tripId, signal }) {
  const { data } = await api.get(`/api/trips/${tripId}/routes/`, { signal })
  return data
}
