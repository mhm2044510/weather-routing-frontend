import axios from 'axios'

/** The one error type that hooks and components receive from the API. */
export class ApiError extends Error {
  constructor({ code, message, status = null, fields = null }) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.fields = fields // field errors, nested like the request body
  }
}

export function toApiError(error) {
  // A cancelled request is not a failure. React Query needs it unchanged.
  if (axios.isCancel(error)) return error

  const { response } = error
  if (!response) {
    return error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT'
      ? new ApiError({ code: 'TIMEOUT', message: 'The server took too long to answer.' })
      : new ApiError({
          code: 'NETWORK_ERROR',
          message: 'The server could not be reached. Check that the backend is running.',
        })
  }

  // The backend sends {error: {code, message, fields}}, except when it crashes.
  const body = response.data?.error
  return new ApiError({
    code: body?.code ?? 'UNEXPECTED_ERROR',
    message: body?.message ?? `The server failed unexpectedly (HTTP ${response.status}).`,
    status: response.status,
    fields: body?.fields ?? null,
  })
}

/** True when the same request might succeed if it is sent again. */
export function isTemporary(error) {
  if (!(error instanceof ApiError)) return false
  return error.status === null || error.status >= 500
}
