import { describe, expect, it } from 'vitest'
import { decisionTitle, describeDecision } from '../components/judgement/judgementText'
import { explainRecommendation, judgeRoute } from './judgement'
import { describeExclusion, formatMissing } from './routeNotes'

const point = (finalRisk, windRisk = 'LOW') => ({
  estimatedArrival: '2026-12-25T10:00:00Z',
  risk: finalRisk && { finalRisk, windRisk, rainRisk: finalRisk, snowRisk: 'LOW', loadRisk: null },
})
const route = (
  routeNumber,
  { severe = 0, high = 0, missing = 0, average = 0, minutes = 600, ...extra },
) => ({
  routeNumber,
  isRecommended: false,
  exclusionReason: null,
  riskMiles: { severe, high, withoutForecast: missing },
  riskSummary: { percentageWithoutForecast: missing / 8 }, // of 800 miles
  rankedSevereMiles: Math.round(severe + missing),
  averageRisk: average,
  estimatedTravelTimeMinutes: minutes,
  ...extra,
})
const isRecommended = true
const decideWith = (rankingRules, ...routes) =>
  explainRecommendation(
    routes.map((item) => judgeRoute(item, [])),
    rankingRules,
  )
const decide = (...routes) => decideWith('CURRENT', ...routes)

describe('judgement', () => {
  it('collects the details of a route', () => {
    const result = judgeRoute(route(1, {}), [point('LOW'), point('HIGH', 'HIGH'), point(null)])
    expect(result).toMatchObject({ worstCode: 'HIGH', worstCount: 1, withoutRating: 1 })
    expect(result.causes).toEqual(['Wind', 'Rain'])
  })

  // The acceptance test of the ranking. Route 1 is better on every later rule.
  it('puts 0 high miles ahead of 200 when both routes have 50 severe miles', () => {
    const result = decide(
      route(1, { severe: 50, high: 200, average: 1, minutes: 300 }),
      route(2, { severe: 50, high: 0, average: 1.2, minutes: 900, isRecommended }),
    )
    expect(result.decidedBy).toBe('high')
    expect(result.winner.route.routeNumber).toBe(2)
    expect(describeDecision(result)).toBe(
      'Route 2 and Route 1 both have 50 mi of severe risk, but Route 2 has less high risk: 0 mi instead of 200 mi.',
    )
  })

  it.each([
    [
      'severe',
      { severe: 10 },
      { severe: 0, high: 300, average: 2, minutes: 900 },
      'Route 2 has the fewest miles of severe risk: 0 mi. The next best, Route 1, has 10 mi.',
    ],
    [
      'average',
      { high: 5, average: 0.6 },
      { high: 5, average: 0.4, minutes: 900 },
      'Route 2 and Route 1 both have 0 mi of severe risk and 5 mi of high risk, but Route 2 has a lower average risk: 0.4 instead of 0.6, where 0 is all low and 3 is all severe.',
    ],
    [
      'average',
      { average: 0.4012 },
      { average: 0.4011 },
      'Route 2 and Route 1 both have 0 mi of severe risk and 0 mi of high risk, but Route 2 has a slightly lower average risk (both round to 0.4).',
    ],
    [
      'time',
      { minutes: 660 },
      { minutes: 600 },
      'Route 2 and Route 1 have the same risk, but Route 2 takes less time: 10 h 0 min instead of 11 h 0 min.',
    ],
  ])('names and explains the rule that decided: %s', (rule, first, second, text) => {
    const result = decide(route(1, first), route(2, { ...second, isRecommended }))
    expect(result.decidedBy).toBe(rule)
    expect(describeDecision(result)).toBe(text)
  })

  it('falls back to the route number', () => {
    const result = decide(route(1, { isRecommended }), route(2, {}))
    expect(result.decidedBy).toBe('number')
    expect(describeDecision(result)).toContain('equal on every rule')
  })

  it('compares with the second best of three routes', () => {
    const result = decide(
      route(1, { severe: 90 }),
      route(2, { severe: 0, isRecommended }),
      route(3, { severe: 20 }),
    )
    expect(result.runnerUp.route.routeNumber).toBe(3)
  })

  it('handles excluded routes and no recommendation', () => {
    const excluded = { exclusionReason: 'NO_TRAVEL', average: null }
    expect(decide(route(1, excluded), route(2, { severe: 80, isRecommended })).decidedBy).toBe(
      'only',
    )
    expect(decide(route(1, excluded)).decidedBy).toBe('none')
  })

  it('does not claim a reason when the backend chose differently', () => {
    const result = decide(route(1, {}), route(2, { high: 40, isRecommended }))
    expect(result.decidedBy).toBeNull()
    expect(describeDecision(result)).toContain('current rules do not explain that choice')
  })
})

describe('missing weather data', () => {
  it.each([
    [
      'severe',
      { missing: 25, average: 0.1 },
      { severe: 20, average: 0.2, minutes: 900 },
      'Route 2 has 20 mi of severe risk. The next best, Route 1, has 0 mi of severe risk and 25 mi with missing weather data. Miles with missing weather data are ranked as if they were severe.',
    ],
    [
      'high',
      { missing: 25, high: 50 },
      { severe: 25, minutes: 900 },
      'Route 2 and Route 1 both have 25 mi that are severe or have missing weather data, but Route 2 has less high risk: 0 mi instead of 50 mi.',
    ],
    [
      'missing',
      { missing: 25, average: 0.1, minutes: 300 },
      { severe: 25, average: 0.1, minutes: 900 },
      'Route 2 and Route 1 rank equally on risk, but Route 2 has complete weather data. It is missing for 25 mi (3.13%) of Route 1.',
    ],
    [
      'missing',
      { missing: 25, average: 0.1 },
      { severe: 12.5, missing: 12.5, average: 0.1 },
      'Route 2 and Route 1 rank equally on risk, but Route 2 has less missing weather data: 12.5 mi (1.56%) instead of 25 mi (3.13%).',
    ],
  ])('ranks it as severe without calling it severe: %s', (rule, first, second, text) => {
    const result = decide(route(1, first), route(2, { ...second, isRecommended }))
    expect(result.decidedBy).toBe(rule)
    expect(describeDecision(result)).toBe(text)
  })

  it('reports the miles and the percentage', () => {
    expect(formatMissing(route(1, { missing: 12.5 }))).toBe('12.5 mi (1.56%)')
    expect(
      describeExclusion(route(1, { missing: 50, exclusionReason: 'FORECAST_UNAVAILABLE' })),
    ).toBe('Too much weather data is missing: 50 mi (6.25%) of this route.')
  })
})

describe('trips planned under earlier rules', () => {
  const best = route(1, { isRecommended })
  const other = route(2, { severe: 40 })

  it('never explains them with the current rules, even when these agree', () => {
    expect(decide(best, other).decidedBy).toBe('severe')
    const result = decideWith('PREVIOUS', best, other)
    expect(result).toMatchObject({ decidedBy: 'previous', runnerUp: null })
    expect(decisionTitle(result)).toBe('Route 1 was recommended under earlier rules')
    expect(describeDecision(result)).toContain('planned before the current ranking rules')
  })

  it('keeps a recommendation that the current rules would not give', () => {
    const result = decideWith('PREVIOUS', route(1, {}), route(2, { severe: 40, isRecommended }))
    expect(result.winner.route.routeNumber).toBe(2)
  })

  it('handles an older trip without a recommendation', () => {
    const result = decideWith('PREVIOUS', other)
    expect(result.winner).toBeNull()
    expect(decisionTitle(result)).toBe('No route was recommended under earlier rules')
    expect(describeDecision(result)).toContain('for comparison only')
  })
})
