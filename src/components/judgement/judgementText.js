import { formatDistance, formatDuration, formatNumber } from '../../utils/formatters'
import { formatMissing } from '../../utils/routeNotes'

const miles = (value) => formatDistance(value, 'mi')
const hasMissing = ({ route }) => route.riskMiles.withoutForecast > 0

/** Missing miles rank as severe, but they are never called severe. */
function describeSevere({ route }) {
  const severe = `${miles(route.riskMiles.severe)} of severe risk`
  return hasMissing({ route })
    ? `${severe} and ${formatNumber(route.riskMiles.withoutForecast, 'mi')} with missing weather data`
    : severe
}

/** The severe miles that two routes have in common. */
function describeEqualSevere(winner, runnerUp) {
  const equal = miles(winner.route.rankedSevereMiles)
  return hasMissing(winner) || hasMissing(runnerUp)
    ? `${equal} that are severe or have missing weather data`
    : `${equal} of severe risk`
}

function describeAverage(winner, runnerUp) {
  const [lower, higher] = [winner, runnerUp].map((item) => formatNumber(item.route.averageRisk))
  return lower === higher
    ? `a slightly lower average risk (both round to ${lower})`
    : `a lower average risk: ${lower} instead of ${higher}, where 0 is all low and 3 is all severe`
}

export function decisionTitle({ decidedBy, winner }) {
  const name = winner && `Route ${winner.route.routeNumber}`
  if (decidedBy === 'previous') {
    return name
      ? `${name} was recommended under earlier rules`
      : 'No route was recommended under earlier rules'
  }
  return name ? `Why ${name} was recommended` : 'Why no route was recommended'
}

/** One or two sentences on why the route was recommended. */
export function describeDecision({ decidedBy, winner, runnerUp }) {
  if (decidedBy === 'previous') {
    return 'This trip was planned before the current ranking rules. Its recommendation has not been changed, and the figures shown are for comparison only.'
  }
  if (decidedBy === 'none') {
    return 'No route can be recommended, because every route has no-travel conditions or too much missing weather data.'
  }
  const best = `Route ${winner.route.routeNumber}`
  if (decidedBy === 'only') return `${best} is the only route that can be recommended.`
  if (!decidedBy) {
    return `${best} was recommended when this trip was planned, but the current rules do not explain that choice.`
  }

  const next = `Route ${runnerUp.route.routeNumber}`
  const severe = describeEqualSevere(winner, runnerUp)
  const { high } = winner.route.riskMiles
  switch (decidedBy) {
    case 'severe':
      return hasMissing(winner) || hasMissing(runnerUp)
        ? `${best} has ${describeSevere(winner)}. The next best, ${next}, has ${describeSevere(runnerUp)}. Miles with missing weather data are ranked as if they were severe.`
        : `${best} has the fewest miles of severe risk: ${miles(winner.route.riskMiles.severe)}. The next best, ${next}, has ${miles(runnerUp.route.riskMiles.severe)}.`
    case 'high':
      return `${best} and ${next} both have ${severe}, but ${best} has less high risk: ${miles(high)} instead of ${miles(runnerUp.route.riskMiles.high)}.`
    case 'average':
      return `${best} and ${next} both have ${severe} and ${miles(high)} of high risk, but ${best} has ${describeAverage(winner, runnerUp)}.`
    case 'missing':
      return hasMissing(winner)
        ? `${best} and ${next} rank equally on risk, but ${best} has less missing weather data: ${formatMissing(winner.route)} instead of ${formatMissing(runnerUp.route)}.`
        : `${best} and ${next} rank equally on risk, but ${best} has complete weather data. It is missing for ${formatMissing(runnerUp.route)} of ${next}.`
    case 'time':
      return `${best} and ${next} have the same risk, but ${best} takes less time: ${formatDuration(winner.route.estimatedTravelTimeMinutes)} instead of ${formatDuration(runnerUp.route.estimatedTravelTimeMinutes)}.`
    default:
      return `${best} and ${next} are equal on every rule, so the first one was chosen.`
  }
}
