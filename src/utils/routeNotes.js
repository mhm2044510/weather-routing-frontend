import { formatNumber, formatPercent } from './formatters'

// Notes about one route, from the figures in the backend's response.

/** For example "25 mi (3.13%)". */
export const formatMissing = ({ riskMiles, riskSummary }) =>
  `${formatNumber(riskMiles.withoutForecast, 'mi')} (${formatPercent(riskSummary.percentageWithoutForecast)})`

/** Why the route cannot be recommended. */
export function describeExclusion(route) {
  switch (route.exclusionReason) {
    case 'NO_TRAVEL':
      return 'Part of this route has no-travel conditions.'
    case 'FORECAST_UNAVAILABLE':
      return `Too much weather data is missing: ${formatMissing(route)} of this route.`
    default:
      return route.exclusionReason
  }
}

// Why the backend rejected further routes, one sentence per reason.
const REJECTIONS = {
  SLOW: (count, limits) =>
    `${count} too slow: more than ${formatPercent(limits.maxExtraTimePercentage)} longer to drive than the fastest route.`,
  SIMILAR: (count, limits) =>
    `${count} too similar: within ${formatNumber(limits.similarityToleranceMiles, 'mi')} of another route for more than ${formatPercent(limits.maxSimilarityPercentage)} of the way.`,
  BACKTRACK: (count) => `${count} would leave the road and come back the same way.`,
  NO_ROAD: (count) => `${count} had no suitable road.`,
  PROVIDER: () => 'The route service stopped answering during the search.',
  SHORT: () => 'The trip is too short for clearly different routes.',
}

/** Why the trip has fewer routes than possible. null when it has all of them. */
export function describeAvailability({ routes, routeRejections, routeLimits }) {
  const { maxRoutes } = routeLimits
  if (routes.length >= maxRoutes) return null
  const reasons = routeRejections
    .filter(({ reason }) => reason in REJECTIONS)
    .map(({ reason, count }) => REJECTIONS[reason](count, routeLimits))
  return {
    title: `${routes.length} of ${maxRoutes} possible routes`,
    text: reasons.length
      ? 'More routes were looked for, but none was a useful choice:'
      : 'No reason was saved for this trip.',
    reasons,
  }
}
