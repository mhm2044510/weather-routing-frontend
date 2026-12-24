import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Button, Slider } from 'antd'
import { riskAppearance } from '../../config/riskLevels'
import { formatDateTime, formatShortTime } from '../../utils/dateUtils'

/** One step per forecast time that the backend returned, never an assumed hour. */
export default function WeatherTimeline({
  groups,
  index,
  withoutForecast,
  riskLayer,
  timeZone,
  onChange,
}) {
  if (!groups.length) {
    return <p className="text-muted">No forecast times are available for this route.</p>
  }
  const label = (step) => formatShortTime(groups[step].time, timeZone)
  const half = `${50 / groups.length}%`

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between gap-3">
        <p>
          <span className="font-semibold">
            {index >= 0 ? formatDateTime(groups[index].time, timeZone) : 'Weather timeline'}
          </span>
          <span className="block text-sm text-muted">
            {index >= 0
              ? `Checkpoint ${groups[index].checkpoints.map((c) => c.sequenceNumber).join(', ')}`
              : 'Move along the trip to see the forecast at each arrival time.'}
          </span>
        </p>
        <div className="flex gap-1">
          <Button
            icon={<LeftOutlined />}
            aria-label="Previous forecast time"
            disabled={index <= 0}
            onClick={() => onChange(index - 1)}
          />
          <Button
            icon={<RightOutlined />}
            aria-label="Next forecast time"
            disabled={index === groups.length - 1}
            onClick={() => onChange(index + 1)}
          />
        </div>
      </div>
      <div className="flex h-3 gap-px" aria-hidden="true">
        {groups.map(({ time, checkpoints }, step) => (
          <span
            key={time}
            className={`flex flex-1 cursor-pointer overflow-hidden rounded-sm ${step === index ? 'outline-2 outline-ink' : ''}`}
            onClick={() => onChange(step)}
          >
            {checkpoints.map((item) => (
              <span
                key={item.checkpointId}
                className="flex-1"
                style={{ background: riskAppearance(item.risk, riskLayer).color }}
              />
            ))}
          </span>
        ))}
      </div>
      {groups.length > 1 && (
        <Slider
          style={{ margin: `4px ${half}` }}
          min={0}
          max={groups.length - 1}
          value={Math.max(index, 0)}
          onChange={onChange}
          tooltip={{ formatter: label }}
          ariaLabelForHandle="Forecast time"
          ariaValueTextFormatterForHandle={label}
        />
      )}
      <div className="flex justify-between text-sm text-muted">
        <span>{label(0)}</span>
        {withoutForecast > 0 && <span>{withoutForecast} checkpoints have no forecast</span>}
        <span>{label(groups.length - 1)}</span>
      </div>
    </div>
  )
}
