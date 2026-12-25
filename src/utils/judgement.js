import { PREVIOUS_RULES, RISK_LEVELS, RISK_TYPES } from '../config/riskLevels'

// Explains the backend's recommendation. It never makes one: the rules below are
// those of the Engine's RouteRecommender, and isRecommended stays the authority.

const severity = (code) => RISK_LEVELS.findIndex((level) => level.code === code)

/** One route with the details that explain its risk. */
export function judgeRoute(route, checkpoints) {
  const rated = checkpoints.filter((item) => item.risk)
  const worstCode = rated.reduce(
    (worst, { risk }) => (severity(risk.finalRisk) > severity(worst) ? risk.finalRisk : worst),
    null,
  )
  const worst = rated.filter((item) => item.risk.finalRisk === worstCode)
  return {
    route,
    worstCode,
    arrival: checkpoints.at(-1)?.estimatedArrival ?? null,
    firstWorst: worst[0] ?? null,
    worstCount: worst.length,
    causes: RISK_TYPES.filter(
      ({ key }) => key !== 'finalRisk' && worst.some((item) => item.risk[key] === worstCode),
    ).map(({ label }) => label),
    withoutRating: checkpoints.length - rated.length,
  }
}

// Lower is better for every rule, and a rule counts only when the ones above it are
// equal. The backend sends the figures as it compares them, so nothing is rounded here.
const COMPARE = {
  // Severe miles plus the miles without weather data.
  severe: (a, b) => a.route.rankedSevereMiles - b.route.rankedSevereMiles,
  high: (a, b) => a.route.riskMiles.high - b.route.riskMiles.high,
  average: (a, b) => a.route.averageRisk - b.route.averageRisk,
  missing: (a, b) => a.route.riskMiles.withoutForecast - b.route.riskMiles.withoutForecast,
  time: (a, b) => a.route.estimatedTravelTimeMinutes - b.route.estimatedTravelTimeMinutes,
  number: (a, b) => a.route.routeNumber - b.route.routeNumber,
}
const RULES = Object.keys(COMPARE)

/**
 * Find the rule that separated the recommended route from the next best one.
 * decidedBy is 'none', 'only', a key of COMPARE, or null when these figures do
 * not explain the backend's choice. It is 'previous' for a trip that was planned
 * under earlier rules: these figures did not decide it, even when they agree.
 */
export function explainRecommendation(judgements, rankingRules) {
  const winner = judgements.find((item) => item.route.isRecommended) ?? null
  if (rankingRules === PREVIOUS_RULES) return { decidedBy: 'previous', winner, runnerUp: null }
  if (!winner) return { decidedBy: 'none', winner: null, runnerUp: null }

  const decidingRule = (a, b) => RULES.find((rule) => COMPARE[rule](a, b) !== 0)
  const eligible = judgements
    .filter((item) => !item.route.exclusionReason)
    .sort((a, b) => {
      const rule = decidingRule(a, b)
      return rule ? COMPARE[rule](a, b) : 0
    })
  if (eligible[0] !== winner) return { decidedBy: null, winner, runnerUp: null }
  if (eligible.length === 1) return { decidedBy: 'only', winner, runnerUp: null }
  return { decidedBy: decidingRule(winner, eligible[1]), winner, runnerUp: eligible[1] }
}
