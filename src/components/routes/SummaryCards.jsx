import { formatDistance, formatDuration, formatPercent } from '../../utils/formatters'

export default function SummaryCards({ routes, route, maxRoutes }) {
  const recommended = routes.find((item) => item.isRecommended)
  const cards = [
    { label: 'Routes found', value: `${routes.length} of ${maxRoutes}` },
    { label: 'Recommended', value: recommended ? `Route ${recommended.routeNumber}` : 'None' },
    {
      label: `Route ${route.routeNumber} distance`,
      value: formatDistance(route.distance, route.distanceUnit),
    },
    {
      label: `Route ${route.routeNumber} travel time`,
      value: formatDuration(route.estimatedTravelTimeMinutes),
    },
    {
      label: `Route ${route.routeNumber} at low risk`,
      value: formatPercent(route.riskSummary.lowPercentage),
    },
  ]
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-5">
      {cards.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end bg-surface px-3 py-2 last:col-span-2 sm:last:col-span-1"
        >
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="text-lg font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
