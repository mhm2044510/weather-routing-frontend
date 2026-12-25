import { NO_VALUE_COLOR } from '../../config/weatherFields'
import { useTheme } from '../../hooks/ui/useTheme'
import { formatNumber } from '../../utils/formatters'

function Row({ sample, children }) {
  return (
    <li className="flex gap-2">
      <span className="flex h-5 w-6 shrink-0 items-center justify-center" aria-hidden="true">
        {sample}
      </span>
      <span>{children}</span>
    </li>
  )
}

export default function WeatherLegend({ field, highest }) {
  const { name } = useTheme()
  const ramp = `linear-gradient(to right, ${field.ramp[name].join(', ')})`
  return (
    <div className="flex max-w-72 flex-col gap-2 rounded-lg border border-line bg-surface/95 px-3 py-2 text-sm">
      <p className="font-semibold">
        {field.label} forecast ({field.unit})
      </p>
      {highest > 0 ? (
        <div>
          <div className="h-3 rounded-sm" style={{ background: ramp }} aria-hidden="true" />
          <p className="flex justify-between">
            <span>0</span>
            <span>{formatNumber(highest)}, highest of the trip</span>
          </p>
        </div>
      ) : (
        <p>
          {highest === null
            ? 'No data. This trip has no forecast.'
            : '0 at every checkpoint that has a forecast.'}
        </p>
      )}
      <ul className="flex flex-col gap-1">
        <Row
          sample={
            <span
              className="size-3 rounded-full border-2 border-ink"
              style={{ background: field.ramp[name][1] }}
            />
          }
        >
          Checkpoint: the forecast there
        </Row>
        <Row sample={<span className="h-3 w-6 rounded-sm" style={{ background: ramp }} />}>
          Between checkpoints: an estimate from the two nearest ones, not a forecast or a
          measurement
        </Row>
        <Row sample={<span className="h-1 w-6 rounded" style={{ background: NO_VALUE_COLOR }} />}>
          Forecast missing
        </Row>
      </ul>
    </div>
  )
}
