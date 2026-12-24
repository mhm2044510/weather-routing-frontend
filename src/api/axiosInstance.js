import axios from 'axios'
import { API_BASE_URL } from '../config/env'
import { toApiError } from './apiError'

export const READ_TIMEOUT_MS = 20_000
// Planning calls GeoNames, OSRM and Open-Meteo in turn, each with a 30 s limit.
export const PLAN_TIMEOUT_MS = 180_000

const api = axios.create({ baseURL: API_BASE_URL, timeout: READ_TIMEOUT_MS })

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(toApiError(error)),
)

export default api
