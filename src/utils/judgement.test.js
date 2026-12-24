import { describe, expect, it } from 'vitest'
import { explainRecommendation, judgeRoute } from './judgement'

const point = (finalRisk, windRisk = 'LOW', hour = 10) => ({
  estimatedArrival: `2026-12-25T${hour}:00:00Z`,
  risk: finalRisk && { finalRisk, windRisk, rainRisk: finalRisk, snowRisk: 'LOW', loadRisk: null },
})
const route = (routeNumber, highPercentage, extra = {}) => ({
  routeNumber,
  isRecommended: false,
  exclusionReason: null,
  riskSummary: { highPercentage, severePercentage: 5, lowPercentage: 50 },
  ...extra,
})
const recommended = { isRecommended: true }
const decide = (...pairs) => explainRecommendation(pairs.map((pair) => judgeRoute(...pair)))

describe('judgement', () => {
  it('collects the figures of a route', () => {
    const result = judgeRoute(route(1, 20), [point('LOW'), point('HIGH', 'HIGH'), point(null)])
    expect(result).toMatchObject({
      worstCode: 'HIGH',
      worstShare: 20,
      worstCount: 1,
      withoutRating: 1,
    })
    expect(result.causes).toEqual(['Wind', 'Rain'])
  })

  it('names the rule that decided', () => {
    const high = [point('HIGH')]
    expect(
      decide([route(1, 0), [point('SEVERE')]], [route(2, 90, recommended), high]).decidedBy,
    ).toBe('risk')
    expect(decide([route(1, 30), high], [route(2, 20, recommended), high]).decidedBy).toBe('share')
    expect(
      decide([route(1, 20), [point('HIGH', 'LOW', 12)]], [route(2, 20, recommended), high])
        .decidedBy,
    ).toBe('arrival')
    expect(decide([route(1, 20, recommended), high], [route(2, 20), high]).decidedBy).toBe('number')
  })

  it('handles excluded routes and no recommendation', () => {
    const excluded = { exclusionReason: 'NO_TRAVEL' }
    const low = [point('LOW')]
    expect(decide([route(1, 0, excluded), low], [route(2, 0, recommended), low]).decidedBy).toBe(
      'only',
    )
    expect(decide([route(1, 0, excluded), low]).decidedBy).toBe('none')
  })

  it('does not claim a reason when the backend chose differently', () => {
    const result = decide(
      [route(1, 0), [point('LOW')]],
      [route(2, 0, recommended), [point('HIGH')]],
    )
    expect(result.decidedBy).toBeNull()
  })
})
