import { describe, expect, it } from 'vitest'
import { checkpointHour, groupByTripHour, tripHour } from './weatherHours'
import { highestValue, mixColors, radiusLimit } from './weatherScale'

const point = (estimatedArrival, forecastTime, windSpeed = 5) => ({
  estimatedArrival,
  weatherForecast: forecastTime && { forecastTime, windSpeed },
})

describe('trip hours', () => {
  it('counts from the departure', () => {
    expect(tripHour('2026-12-26T11:00:00Z', '2026-12-26T11:00:00Z')).toBe(0)
    expect(tripHour('2026-12-26T12:00:00Z', '2026-12-26T11:30:00Z')).toBe(0)
    expect(tripHour('2026-12-28T11:00:00Z', '2026-12-26T11:00:00Z')).toBe(48)
  })

  it('uses the real forecast time, and the arrival only without a forecast', () => {
    const departure = '2026-12-26T11:00:00Z'
    expect(checkpointHour(point('2026-12-26T11:46:00Z', '2026-12-26T12:00:00Z'), departure)).toBe(1)
    expect(checkpointHour(point('2026-12-26T11:46:00Z', null), departure)).toBe(1)
    expect(checkpointHour(point(null, null), departure)).toBeNull()
  })

  it('separates hours with and without a forecast', () => {
    const result = groupByTripHour(
      [
        point('2026-12-26T11:00:00Z', '2026-12-26T11:00:00Z'),
        point('2026-12-26T11:46:00Z', '2026-12-26T12:00:00Z'),
        point('2026-12-26T14:20:00Z', null),
      ],
      '2026-12-26T11:00:00Z',
    )
    expect([...result.withForecast.keys()]).toEqual([0, 1])
    expect([...result.withoutForecast.keys()]).toEqual([4])
    expect(result.lastHour).toBe(4)
  })
})

describe('weather scale', () => {
  it('finds the highest real value and mixes colours', () => {
    const routes = [{ checkpoints: [point('x', 'y', 12), point('x', null)] }, { checkpoints: [] }]
    expect(highestValue(routes, 'windSpeed')).toBe(12)
    expect(highestValue([{ checkpoints: [point('x', null)] }], 'windSpeed')).toBeNull()
    expect(highestValue([{ checkpoints: [point('x', 'y', 0)] }], 'windSpeed')).toBe(0)
    expect(mixColors(['#000000', '#ffffff'], 0.5)).toBe('rgb(128, 128, 128)')
  })

  it('keeps circles smaller than half the distance between checkpoints', () => {
    // At zoom 8 on the equator, one pixel is 0.19 miles.
    expect(radiusLimit(10, 0, 8)).toBeCloseTo(22.1, 1)
    expect(radiusLimit(50, 0, 8)).toBeCloseTo(5 * radiusLimit(10, 0, 8))
  })
})
