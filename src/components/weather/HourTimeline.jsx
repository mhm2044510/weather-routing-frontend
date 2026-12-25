import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Button, Slider } from 'antd'
import { NO_VALUE_COLOR } from '../../config/weatherFields'
import { useTheme } from '../../hooks/ui/useTheme'
import { describeWeather } from '../../utils/heatmapText'
import { mixColors } from '../../utils/weatherScale'

const markAt = (hour) => [hour, { label: `${hour} h`, style: { whiteSpace: 'nowrap' } }]

export default function HourTimeline({ heatmap, total, timeZone }) {
  const { hour, lastHour, hasHourly, hourlyHighest, highest, field, goToHour } = heatmap
  const { name } = useTheme()
  const marks = Object.fromEntries([0, 12, 24, 36, 48].filter((h) => h <= lastHour).map(markAt))
  const cell = `${50 / (lastHour + 1)}%`
  const colorOf = (value) =>
    value === null ? NO_VALUE_COLOR : mixColors(field.ramp[name], highest > 0 ? value / highest : 0)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div role="status" className="min-w-0 flex-1 basis-72">
          <p className="font-semibold">
            {hour === null ? 'At the hour of arrival' : `Hour ${hour} after departure`}
          </p>
          <p className="text-sm text-muted">{describeWeather(heatmap, total, timeZone)}</p>
        </div>
        {hasHourly && (
          <div className="flex gap-1">
            <Button
              type={hour === null ? 'primary' : 'default'}
              onClick={() => goToHour(hour === null ? 0 : null)}
            >
              {hour === null ? 'Back to hour 0' : 'Show arrival hours'}
            </Button>
            <Button
              icon={<LeftOutlined />}
              aria-label="Previous hour"
              disabled={!hour}
              onClick={() => goToHour(hour - 1)}
            />
            <Button
              icon={<RightOutlined />}
              aria-label="Next hour"
              disabled={hour === lastHour}
              onClick={() => goToHour(hour === null ? 0 : hour + 1)}
            />
          </div>
        )}
      </div>

      {hasHourly ? (
        <div>
          {/* One cell per hour, in the colour of its highest value on this route. */}
          <div className="flex h-3 gap-px" aria-hidden="true">
            {hourlyHighest.map((value, cellHour) => (
              <span
                key={cellHour}
                onClick={() => goToHour(cellHour)}
                className={`flex-1 cursor-pointer rounded-xs ${
                  cellHour === hour ? 'outline-2 outline-ink' : ''
                }`}
                style={{ background: colorOf(value) }}
              />
            ))}
          </div>
          <Slider
            style={{ margin: `6px ${cell} 26px` }}
            min={0}
            max={lastHour}
            marks={marks}
            included={false}
            value={hour ?? 0}
            onChange={goToHour}
            tooltip={{ open: false }}
            ariaLabelForHandle="Hours after departure"
            ariaValueTextFormatterForHandle={(value) => `Hour ${value}`}
          />
          <p className="text-sm text-muted">
            Each cell has the colour of the highest {field.label.toLowerCase()} on this route in
            that hour. Grey cells have no forecast.
          </p>
        </div>
      ) : (
        <p className="text-sm">
          This trip was saved before hourly forecasts were kept, so only the hours of arrival are
          available. Plan the trip again to see all {lastHour} hours.
        </p>
      )}
    </div>
  )
}
