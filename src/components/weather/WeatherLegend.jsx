import { NO_VALUE_COLOR } from '../../config/weatherFields'
import { useTheme } from '../../hooks/ui/useTheme'
import { formatNumber } from '../../utils/formatters'

export default function WeatherLegend({ field, highest, singleHour }) {
  const { name } = useTheme()
  return (
    <div className="flex max-w-64 flex-col gap-2 rounded-lg border border-line bg-surface/95 px-3 py-2 text-sm">
      <p className="font-semibold">
        {field.label} at each checkpoint ({field.unit})
      </p>
      {highest > 0 ? (
        <div>
          <div
            className="h-3 rounded-sm"
            style={{ background: `linear-gradient(to right, ${field.ramp[name].join(', ')})` }}
            aria-hidden="true"
          />
          <p className="flex justify-between">
            <span>0</span>
            <span>{formatNumber(highest)}, highest of the trip</span>
          </p>
        </div>
      ) : (
        <p>
          {highest === null
            ? 'No data. This trip has no forecast.'
            : `0 at every checkpoint that has a forecast.`}
        </p>
      )}
      <p className="flex items-center gap-2">
        <span
          className="size-3 shrink-0 rounded-full border-2 bg-canvas"
          style={{ borderColor: NO_VALUE_COLOR }}
          aria-hidden="true"
        />
        {singleHour ? 'No forecast for this hour' : 'No forecast'}
      </p>
      <p className="text-muted">The weather between checkpoints is not known.</p>
    </div>
  )
}
