import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'
import { CHECKPOINT_INTERVALS, FORM_DEFAULTS } from '../config/formDefaults'
import { isBeyondForecast, isPast, toUtcIso } from './dateUtils'
import { formatDuration } from './formatters'
import { boundsOf } from './geojson'
import { groupByDay, groupByForecastTime } from './timeline'
import { toFormErrors, toTripPayload } from './tripPayload'

const date = dayjs('2026-12-25T00:00')
const time = dayjs('2026-01-01T05:00')

describe('dates', () => {
  it('reads the picked time in the chosen zone', () => {
    expect(toUtcIso(date, time, 'America/Chicago')).toBe('2026-12-25T11:00:00Z')
    expect(toUtcIso(date, time, 'UTC')).toBe('2026-12-25T05:00:00Z')
    expect(toUtcIso(dayjs('2026-07-01'), time, 'America/Chicago')).toBe('2026-07-01T10:00:00Z')
  })

  it('refuses a time skipped by daylight saving', () => {
    const skipped = dayjs('2026-01-01T02:30')
    expect(toUtcIso(dayjs('2027-03-14'), skipped, 'America/Chicago')).toBeNull()
  })

  it('knows the past and the end of the forecast', () => {
    const now = dayjs('2026-12-24T13:00:00Z')
    expect(isPast('2026-12-24T12:59:00Z', now)).toBe(true)
    expect(isBeyondForecast('2027-01-08T23:00:00Z', now)).toBe(false)
    expect(isBeyondForecast('2027-01-09T00:00:00Z', now)).toBe(true)
  })
})

describe('trip payload', () => {
  it('starts with 25-mile checkpoints and offers 10, 25 and 50', () => {
    expect(FORM_DEFAULTS.checkpointIntervalMiles).toBe(25)
    expect(CHECKPOINT_INTERVALS).toEqual([10, 25, 50])
  })

  it('has exactly the structure the backend expects', () => {
    const payload = toTripPayload({
      ...FORM_DEFAULTS,
      origin: { stateCode: 'TX', city: 'Dallas' },
      destination: { stateCode: 'CO', city: 'Denver' },
      departureDate: date,
      departureTime: time,
      timeZone: 'America/Chicago',
    })
    expect(payload).toEqual({
      origin: { city: 'Dallas', stateCode: 'TX' },
      destination: { city: 'Denver', stateCode: 'CO' },
      departureDateTime: '2026-12-25T11:00:00Z',
      loadWeight: 18000,
      drivingSpeed: 65,
      checkpointIntervalMiles: 25,
      drivingRules: {
        breakInterval: 8,
        breakDurationMinutes: 30,
        maxDailyDrivingHours: 11,
        dailyRestDuration: 10,
        maxOnDutyHours: 14,
        weeklyDrivingLimit: 70,
        weeklyDrivingPeriodDays: 8,
        restartDuration: 34,
      },
    })
  })

  it('places backend errors on the right inputs', () => {
    expect(
      toFormErrors({ origin: { stateCode: ['Unknown'] }, departureDateTime: ['Bad'] }),
    ).toEqual([
      { name: ['origin', 'stateCode'], errors: ['Unknown'] },
      { name: ['departureTime'], errors: ['Bad'] },
    ])
  })
})

describe('results', () => {
  it('groups checkpoints by the forecast times that exist', () => {
    const at = (forecastTime) => ({ weatherForecast: forecastTime ? { forecastTime } : null })
    const groups = groupByForecastTime([
      at('2026-12-25T11:00:00Z'),
      at('2026-12-25T12:00:00Z'),
      at('2026-12-25T12:00:00Z'),
      at(null),
    ])
    expect(groups.map((group) => group.checkpoints.length)).toEqual([1, 2])
  })

  it('splits the trip into days of the shown time zone', () => {
    const stops = ['2026-12-26T04:00:00Z', '2026-12-26T07:00:00Z'].map((estimatedArrival) => ({
      estimatedArrival,
    }))
    const sizes = (zone) => groupByDay(stops, zone).map((group) => group.stops.length)
    expect(sizes('UTC')).toEqual([2])
    expect(sizes('America/Chicago')).toEqual([1, 1])
  })

  it('formats durations and finds bounds', () => {
    expect(formatDuration(790)).toBe('13 h 10 min')
    expect(
      boundsOf([
        [-96, 32],
        [-105, 40],
        [-100, 30],
      ]),
    ).toEqual([
      [-105, 30],
      [-96, 40],
    ])
    expect(boundsOf([])).toBeNull()
  })
})
