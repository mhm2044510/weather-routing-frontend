import api, { PLAN_TIMEOUT_MS } from './axiosInstance'

/** Plan and save a trip. Returns {tripId}. */
export async function planTrip(payload) {
  const { data } = await api.post('/api/trips/plan/', payload, { timeout: PLAN_TIMEOUT_MS })
  return data
}

export async function fetchTrips({ page, pageSize, signal }) {
  const { data } = await api.get('/api/trips/', { params: { page, pageSize }, signal })
  return data
}

export async function fetchTrip({ tripId, signal }) {
  const { data } = await api.get(`/api/trips/${tripId}/`, { signal })
  return data
}
