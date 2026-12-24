import { NO_FORECAST, RISK_LEVELS } from '../../config/riskLevels'
import RiskBadge from '../common/RiskBadge'

export default function MapLegend({ title }) {
  return (
    <details open className="rounded-lg border border-line bg-surface/95 px-3 py-2 text-sm">
      <summary className="cursor-pointer font-semibold">{title}</summary>
      <ul className="flex flex-col gap-1 pt-2">
        {[...RISK_LEVELS, NO_FORECAST].map((level) => (
          <li key={level.label}>
            <RiskBadge appearance={level} />
          </li>
        ))}
        <li className="flex items-center gap-2 pt-1">
          <span
            className="h-2.5 w-5 rounded-full border-2 border-ink bg-accent"
            aria-hidden="true"
          />
          Recommended route
        </li>
      </ul>
    </details>
  )
}
