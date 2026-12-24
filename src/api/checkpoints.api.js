import api from './axiosInstance'

export async function fetchTripCheckpoints({ tripId, signal }) {
  const { data } = await api.get(`/api/trips/${tripId}/checkpoints/`, { signal })
  return data
}
