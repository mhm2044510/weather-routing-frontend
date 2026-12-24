import { RISK_TYPES, riskAppearance } from '../../config/riskLevels'
import { formatTime, minutesBetween } from '../../utils/dateUtils'
import { formatDuration, formatNumber } from '../../utils/formatters'
import RiskBadge from '../common/RiskBadge'

const CAUSES = RISK_TYPES.filter(({ key }) => key !== 'finalRisk')

/** The conditions that reach the final risk, unless that risk is low. */
function causesOf(risk) {
  if (!risk || risk.finalRisk === 'LOW') return ''
  return CAUSES.filter(({ key }) => risk[key] === risk.finalRisk)
    .map(({ label }) => label.toLowerCase())
    .join(', ')
}

export default function TimelineStop({ checkpoint, previous, place, isLast, timeZone }) {
  const { estimatedArrival, weatherForecast: weather, risk } = checkpoint
  const appearance = riskAppearance(risk)
  const causes = causesOf(risk)
  const elapsed = previous && minutesBetween(previous.estimatedArrival, estimatedArrival)

  return (
    <li className="grid grid-cols-[5.75rem_1.25rem_1fr] gap-x-3">
      <div className="text-right">
        <span className="font-semibold tabular-nums">
          {estimatedArrival ? formatTime(estimatedArrival, timeZone) : '--:--'}
        </span>
        {elapsed > 0 && (
          <span
            className="block text-sm whitespace-nowrap text-muted"
            title="Since the previous checkpoint"
          >
            +{formatDuration(elapsed)}
          </span>
        )}
      </div>
      <div className="flex flex-col items-center" aria-hidden="true">
        <span
          className="mt-1 size-4 shrink-0 rounded-full border-2 border-surface outline-1 outline-line"
          style={{ background: appearance.color }}
        />
        {!isLast && <span className="w-0.5 flex-1 bg-line" />}
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 pb-6">
        <div>
          <p className="font-semibold">{place ?? `Checkpoint ${checkpoint.sequenceNumber}`}</p>
          <p className="text-sm text-muted">
            {place && `Checkpoint ${checkpoint.sequenceNumber}, `}
            {formatNumber(checkpoint.distanceFromStart, 'mi')} from start
          </p>
        </div>
        <div className="w-full sm:w-80">
          <p>
            <RiskBadge appearance={appearance} />
            {causes && <span className="text-muted"> from {causes}</span>}
          </p>
          {weather && (
            <p className="text-sm text-muted">
              Wind {formatNumber(weather.windSpeed, 'mph')}, rain{' '}
              {formatNumber(weather.rainAmount, 'in/hr')}, snow{' '}
              {formatNumber(weather.snowAmount, 'in/hr')}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}
