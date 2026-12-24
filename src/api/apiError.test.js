import { AxiosError, CanceledError } from 'axios'
import { describe, expect, it } from 'vitest'
import { isTemporary, toApiError } from './apiError'

const failed = (status, data) => new AxiosError('x', 'ERR', {}, {}, { status, data })

describe('toApiError', () => {
  it('keeps the code, message and fields sent by the backend', () => {
    const fields = { origin: { stateCode: ['Unknown US state code.'] } }
    const error = toApiError(
      failed(400, { error: { code: 'VALIDATION_ERROR', message: 'Bad', fields } }),
    )
    expect(error).toMatchObject({ code: 'VALIDATION_ERROR', message: 'Bad', status: 400, fields })
    expect(isTemporary(error)).toBe(false)
  })

  it('handles an HTML error page', () => {
    const error = toApiError(failed(500, '<html></html>'))
    expect(error.code).toBe('UNEXPECTED_ERROR')
    expect(isTemporary(error)).toBe(true)
  })

  it('tells a timeout from an unreachable server', () => {
    expect(toApiError(new AxiosError('x', 'ECONNABORTED')).code).toBe('TIMEOUT')
    expect(toApiError(new AxiosError('x', 'ERR_NETWORK')).code).toBe('NETWORK_ERROR')
  })

  it('leaves cancelled requests alone', () => {
    const cancelled = new CanceledError()
    expect(toApiError(cancelled)).toBe(cancelled)
  })
})
