import { NO_FORECAST, RISK_LEVELS } from '../../config/riskLevels'
import RiskBadge from '../common/RiskBadge'
import RouteSwatch from '../common/RouteSwatch'

/** routes are the ones on the map, with their colours. */
export default function MapLegend({ title, routes }) {
  return (
    <details open className="rounded-lg border border-line bg-surface/95 px-3 py-2 text-sm">
      <summary className="cursor-pointer font-semibold">{title}</summary>
      <ul className="flex flex-col gap-1 pt-2">
        {[...RISK_LEVELS, NO_FORECAST].map((level) => (
          <li key={level.label}>
            <RiskBadge appearance={level} />
          </li>
        ))}
        {routes.map(({ routeId, routeNumber, isRecommended }) => (
          <li key={routeId} className="flex items-center gap-2">
            <RouteSwatch number={routeNumber} outlined={isRecommended} />
            Route {routeNumber}
            {isRecommended && ', recommended'}
          </li>
        ))}
      </ul>
    </details>
  )
}
