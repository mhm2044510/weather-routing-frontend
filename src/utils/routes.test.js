import { describe, expect, it } from 'vitest'
import { palettes, routeColor } from '../config/palette'
import { labelPosition, toRouteFeatures } from './geojson'
import { describeAvailability } from './routeNotes'

const routeLimits = {
  maxRoutes: 3,
  maxExtraTimePercentage: 25,
  maxSimilarityPercentage: 70,
  similarityToleranceMiles: 5,
}
const trip = (count, routeRejections = []) => ({
  routes: Array.from({ length: count }, (_, i) => ({ routeNumber: i + 1 })),
  routeRejections,
  routeLimits,
})

describe('route availability', () => {
  it('says nothing when all routes were found', () => {
    expect(describeAvailability(trip(3))).toBeNull()
  })

  it('explains every reason with the limits of the backend', () => {
    const result = describeAvailability(
      trip(1, [
        { reason: 'SLOW', count: 4 },
        { reason: 'SIMILAR', count: 2 },
      ]),
    )
    expect(result.title).toBe('1 of 3 possible routes')
    expect(result.reasons).toEqual([
      '4 too slow: more than 25% longer to drive than the fastest route.',
      '2 too similar: within 5 mi of another route for more than 70% of the way.',
    ])
  })

  it.each([
    ['BACKTRACK', '2 would leave the road and come back the same way.'],
    ['NO_ROAD', '2 had no suitable road.'],
    ['PROVIDER', 'The route service stopped answering during the search.'],
    ['SHORT', 'The trip is too short for clearly different routes.'],
  ])('explains %s', (reason, text) => {
    expect(describeAvailability(trip(2, [{ reason, count: 2 }])).reasons).toEqual([text])
  })

  it('claims no reason for older trips and ignores unknown ones', () => {
    for (const rejections of [[], [{ reason: 'NEW', count: 1 }]]) {
      const result = describeAvailability(trip(2, rejections))
      expect(result).toMatchObject({ reasons: [], text: 'No reason was saved for this trip.' })
    }
  })
})

describe('routes on the map', () => {
  it('gives every route its own colour in both themes', () => {
    for (const palette of Object.values(palettes)) {
      const colors = [1, 2, 3].map((number) => routeColor(palette, number))
      expect(new Set(colors).size).toBe(3)
    }
    const route = { geometry: null, routeId: 7, routeNumber: 2, isRecommended: true }
    const { features } = toRouteFeatures([route], (number) => `color ${number}`)
    expect(features[0].properties).toEqual({ routeId: 7, isRecommended: true, color: 'color 2' })
  })

  it('places a number where the route is far from the others', () => {
    const line = (height) =>
      Array.from({ length: 101 }, (_, i) => [
        i / 10 - 100,
        35 + height * Math.sin((i / 100) * Math.PI),
      ])
    const [longitude, latitude] = labelPosition(line(2), [line(0), line(-2)])
    expect(longitude).toBeCloseTo(-95, 0)
    expect(latitude).toBeGreaterThan(36.9)
    expect(labelPosition(line(1), [])).toEqual(line(1)[50])
  })
})
