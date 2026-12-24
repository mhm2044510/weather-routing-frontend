import { riskAppearance } from '../../config/riskLevels'
import { formatDateTime } from '../../utils/dateUtils'
import { formatPercent } from '../../utils/formatters'

const levelName = (code) => riskAppearance({ finalRisk: code }).label.toLowerCase()

/** One or two sentences on why the route was recommended. */
export function describeDecision({ decidedBy, winner, runnerUp }, timeZone) {
  if (decidedBy === 'none') {
    return 'No route can be recommended, because every route has no-travel conditions or an incomplete forecast.'
  }
  const best = `Route ${winner.route.routeNumber}`
  const next = runnerUp && `Route ${runnerUp.route.routeNumber}`
  switch (decidedBy) {
    case 'only':
      return `${best} is the only route that can be recommended.`
    case 'risk':
      return `${best} never goes above ${levelName(winner.worstCode)} risk. The next best, ${next}, reaches ${levelName(runnerUp.worstCode)}.`
    case 'share':
      return `${best} and ${next} both reach ${levelName(winner.worstCode)} risk, but ${best} has less of it: ${formatPercent(winner.worstShare)} of its distance instead of ${formatPercent(runnerUp.worstShare)}.`
    case 'arrival':
      return `${best} and ${next} have the same risk, but ${best} arrives earlier: ${formatDateTime(winner.arrival, timeZone)}.`
    case 'number':
      return `${best} and ${next} are equal on every rule, so the first one was chosen.`
    default:
      return `${best} was recommended by the backend.`
  }
}
