import api from './axiosInstance'

export async function fetchStates({ signal } = {}) {
  const { data } = await api.get('/api/locations/states/', { signal })
  return data.states
}

export async function searchCities({ state, search, signal }) {
  const { data } = await api.get('/api/locations/cities/', {
    params: { state, search },
    signal,
  })
  return data.cities
}
