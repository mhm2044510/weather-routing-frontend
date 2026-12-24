import { RISK_LEVELS, RISK_TYPES } from '../config/riskLevels'

// Explains the backend's recommendation. It never makes one: the rules below are
// those of the Engine's RouteRecommender, and isRecommended stays the authority.

const severity = (code) => RISK_LEVELS.findIndex((level) => level.code === code)

/** The figures the Engine compared for one route. */
export function judgeRoute(route, checkpoints) {
  const rated = checkpoints.filter((item) => item.risk)
  const worstCode = rated.reduce(
    (worst, { risk }) => (severity(risk.finalRisk) > severity(worst) ? risk.finalRisk : worst),
    null,
  )
  const worst = rated.filter((item) => item.risk.finalRisk === worstCode)
  const level = RISK_LEVELS.find((item) => item.code === worstCode)
  return {
    route,
    worstCode,
    worstShare: level ? route.riskSummary[level.summaryKey] : null,
    arrival: checkpoints.at(-1)?.estimatedArrival ?? null,
    firstWorst: worst[0] ?? null,
    worstCount: worst.length,
    causes: RISK_TYPES.filter(
      ({ key }) => key !== 'finalRisk' && worst.some((item) => item.risk[key] === worstCode),
    ).map(({ label }) => label),
    withoutRating: checkpoints.length - rated.length,
  }
}

const COMPARE = {
  risk: (a, b) => severity(a.worstCode) - severity(b.worstCode),
  share: (a, b) => a.worstShare - b.worstShare,
  arrival: (a, b) => Date.parse(a.arrival) - Date.parse(b.arrival),
  number: (a, b) => a.route.routeNumber - b.route.routeNumber,
}
const RULES = Object.keys(COMPARE)

/**
 * Find the rule that separated the recommended route from the next best one.
 * decidedBy is 'none', 'only', a key of COMPARE, or null when these figures do
 * not explain the backend's choice.
 */
export function explainRecommendation(judgements) {
  const winner = judgements.find((item) => item.route.isRecommended)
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
