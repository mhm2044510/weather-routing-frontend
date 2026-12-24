import { NO_FORECAST, RISK_LEVELS } from '../../config/riskLevels'
import { formatPercent } from '../../utils/formatters'

/** Share of the route's miles at each risk level, exactly as the backend reports it. */
export default function RiskShareBar({ summary }) {
  const shares = [...RISK_LEVELS, NO_FORECAST]
    .map((level) => ({ ...level, value: summary[level.summaryKey] }))
    .filter(({ value }) => value > 0)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-2.5 gap-0.5 overflow-hidden rounded" aria-hidden="true">
        {shares.map(({ label, color, value }) => (
          <span key={label} style={{ background: color, flexGrow: value, flexBasis: 0 }} />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
        {shares.map(({ label, color, value }) => (
          <li key={label} className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-sm"
              style={{ background: color }}
              aria-hidden="true"
            />
            {label} {formatPercent(value)}
          </li>
        ))}
      </ul>
    </div>
  )
}
