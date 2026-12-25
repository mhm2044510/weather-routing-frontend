import { describe, expect, it } from 'vitest'
import { checkpointHour, groupByTripHour, tripHour } from './weatherHours'
import { describeWeather } from './heatmapText'
import { toBandFeatures } from './geojson'
import { forecastTimeOf, highestOf, highestPerHour, indexByCheckpoint } from './hourlyWeather'
import { buildBand, cutLine, estimateBetween } from './weatherBand'
import { mixColors, radiusLimit } from './weatherScale'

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
  it('mixes colours', () => {
    expect(mixColors(['#000000', '#ffffff'], 0.5)).toBe('rgb(128, 128, 128)')
  })

  it('keeps circles smaller than half the distance between checkpoints', () => {
    // At zoom 8 on the equator, one pixel is 0.19 miles.
    expect(radiusLimit(10, 0, 8)).toBeCloseTo(22.1, 1)
    expect(radiusLimit(50, 0, 8)).toBeCloseTo(5 * radiusLimit(10, 0, 8))
  })
})

describe('hourly weather', () => {
  const list = (value) => Array.from({ length: 49 }, (_, hour) => value(hour))
  const item = (checkpointId, windSpeed) => ({ checkpointId, windSpeed })
  const weather = {
    firstForecastTime: '2026-12-26T12:00:00Z',
    routes: [
      {
        checkpoints: [
          item(
            1,
            list((h) => h),
          ),
          item(
            2,
            list((h) => h + 10),
          ),
        ],
      },
      {
        checkpoints: [
          item(
            3,
            list((h) => (h < 40 ? 5 : null)),
          ),
        ],
      },
    ],
  }

  it('has the selected hour for every checkpoint, also after the truck arrived', () => {
    const byCheckpoint = indexByCheckpoint(weather)
    const at = (hour) => [1, 2, 3].map((id) => byCheckpoint.get(id).windSpeed[hour])
    expect(at(24)).toEqual([24, 34, 5])
    expect(at(48)).toEqual([48, 58, null])
    expect(forecastTimeOf(weather, 48)).toBe('2026-12-28T12:00:00.000Z')
  })

  it('separates a missing value from 0', () => {
    expect(highestOf([[null, undefined], []])).toBeNull()
    expect(highestOf([[null, 0]])).toBe(0)
    const items = [...indexByCheckpoint(weather).values()]
    expect(highestPerHour(items.slice(2), 'windSpeed', 48).slice(38, 42)).toEqual([
      5,
      5,
      null,
      null,
    ])
    expect(highestPerHour(items, 'windSpeed', 48)).toHaveLength(49)
  })

  it('finds the highest of more values than a function call can take', () => {
    expect(highestOf([Array.from({ length: 200_000 }, (_, i) => i)])).toBe(199_999)
  })
})

describe('weather band', () => {
  const line = [
    [-100, 30],
    [-100, 31],
    [-100, 32],
  ]
  const at = (...miles) => miles.map((distanceFromStart) => ({ distanceFromStart }))

  it('estimates on a straight line between two checkpoints', () => {
    expect(estimateBetween(10, 20, 0)).toBe(10)
    expect(estimateBetween(10, 20, 0.25)).toBe(12.5)
    expect(estimateBetween(20, 10, 0.5)).toBe(15)
  })

  it('never estimates across a missing forecast', () => {
    expect(estimateBetween(10, null, 0.49)).toBe(10)
    expect(estimateBetween(10, null, 0.5)).toBeNull()
    expect(estimateBetween(null, 20, 0.49)).toBeNull()
    expect(estimateBetween(null, null, 0.5)).toBeNull()
  })

  it('covers the whole route without a gap', () => {
    const band = buildBand(line, at(0, 50, 100), [0, 10, 20])
    expect(band).toHaveLength(24)
    expect(band[0].line[0]).toEqual([-100, 30])
    expect(band.at(-1).line.at(-1)[1]).toBeCloseTo(32)
    for (let i = 1; i < band.length; i += 1) {
      expect(band[i].line[0]).toEqual(band[i - 1].line.at(-1))
      expect(band[i].value).toBeGreaterThan(band[i - 1].value)
    }
  })

  it('leaves the half on each side of a missing checkpoint without a value', () => {
    const band = buildBand(line, at(0, 50, 100), [10, null, 10])
    const missing = band.filter(({ value }) => value === null)
    expect(missing).toHaveLength(12)
    expect(missing[0].line[0][1]).toBeCloseTo(30.5) // a quarter of the way
    expect(missing.at(-1).line.at(-1)[1]).toBeCloseTo(31.5)
    const { features } = toBandFeatures(band, (value) => (value === null ? 'grey' : 'green'))
    expect(new Set(features.map(({ properties: p }) => `${p.hasValue} ${p.color}`))).toEqual(
      new Set(['true green', 'false grey']),
    )
  })

  it('handles a short last stretch and many checkpoints', () => {
    const many = at(...Array.from({ length: 281 }, (_, i) => i * 10), 2805)
    const band = buildBand(
      line,
      many,
      many.map(() => 1),
    )
    expect(band.length).toBeLessThanOrEqual(1500)
    expect(band.at(-1).line.at(-1)[1]).toBeCloseTo(32)
    expect(buildBand(line, at(0), [1])).toEqual([])
  })

  it('keeps the bends of the road when it cuts a line', () => {
    const [first, second] = cutLine(line, [0, 0.75, 1])
    expect(first).toHaveLength(3)
    expect(first[1]).toEqual([-100, 31])
    expect(second[0][1]).toBeCloseTo(31.5)
  })
})

describe('heatmap text', () => {
  const heatmap = {
    hour: 24,
    forecastTime: '2026-12-26T12:00:00Z',
    field: { label: 'Wind' },
    missing: [],
    reached: [],
    lastArrivalHour: 11,
  }
  const describeIt = (changes) => describeWeather({ ...heatmap, ...changes }, 5, 'UTC')

  it('says that every checkpoint is shown, also after the arrival', () => {
    expect(describeIt()).toBe(
      'Forecast for Sat 26 Dec 2026, 12:00 at all 5 checkpoints. The truck has already arrived.',
    )
    expect(describeIt({ hour: 3, reached: [{ sequenceNumber: 2 }] })).toContain(
      'The truck reaches Checkpoint 2 in this hour.',
    )
  })

  it('names the checkpoints without a forecast', () => {
    const missing = [{ sequenceNumber: 2 }, { sequenceNumber: 4 }]
    expect(describeIt({ missing })).toContain(
      'at 3 of 5 checkpoints. Checkpoints 2, 4: no wind forecast.',
    )
    expect(describeIt({ missing: Array(5).fill({ sequenceNumber: 1 }) })).toMatch(/^No data/)
  })
})
