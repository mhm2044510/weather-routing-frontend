import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Button, Slider } from 'antd'
import { TIMELINE_HOURS } from '../../config/weatherFields'
import { formatDateTime } from '../../utils/dateUtils'

const HOURS = Array.from({ length: TIMELINE_HOURS + 1 }, (_, hour) => hour)
const MARKS = Object.fromEntries(
  [0, 12, 24, 36, 48].map((hour) => [
    hour,
    { label: `${hour} h`, style: { whiteSpace: 'nowrap' } },
  ]),
)

const listNumbers = (checkpoints) => {
  const numbers = checkpoints.map((item) => item.sequenceNumber)
  if (numbers.length === 1) return `Checkpoint ${numbers[0]}`
  return numbers.length > 4
    ? `Checkpoints ${numbers[0]} to ${numbers.at(-1)}`
    : `Checkpoints ${numbers.join(', ')}`
}

/** What the backend has for the selected hour, in one sentence. */
function describeHour({ hour, hours, matching }, timeZone) {
  if (hour === null) {
    const without = [...hours.withoutForecast.values()].flat()
    if (!hours.withForecast.size) return 'No data. No checkpoint of this route has a forecast.'
    return `Each checkpoint shows the forecast for the hour the truck arrives.${
      without.length ? ` ${listNumbers(without)}: no forecast.` : ''
    }`
  }
  const missing = hours.withoutForecast.get(hour)
  if (matching.length) {
    const time = formatDateTime(matching[0].weatherForecast.forecastTime, timeZone)
    const also = missing ? ` ${listNumbers(missing)}: no forecast.` : ''
    return `${listNumbers(matching)}, forecast for ${time}.${also}`
  }
  if (missing) return `No data. ${listNumbers(missing)}: reached in this hour, but no forecast.`
  if (hour > hours.lastHour) return `No data. The trip ends at hour ${hours.lastHour}.`
  return 'No data. The truck reaches no checkpoint in this hour.'
}

export default function HourTimeline({ heatmap, timeZone }) {
  const { hour, hours, matching, goToHour, previousHour, nextHour, afterTimeline } = heatmap
  const cell = `${50 / HOURS.length}%`

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div role="status">
          <p className="font-semibold">
            {hour === null ? 'Whole route' : `Hour ${hour} after departure`}
          </p>
          <p className={`text-sm ${hour !== null && !matching.length ? '' : 'text-muted'}`}>
            {describeHour(heatmap, timeZone)}
          </p>
        </div>
        <div className="flex gap-1">
          <Button disabled={hour === null} onClick={() => goToHour(null)}>
            Whole route
          </Button>
          <Button
            icon={<LeftOutlined />}
            aria-label="Previous hour with a forecast"
            title="Previous hour with a forecast"
            disabled={previousHour === null}
            onClick={() => goToHour(previousHour)}
          />
          <Button
            icon={<RightOutlined />}
            aria-label="Next hour with a forecast"
            title="Next hour with a forecast"
            disabled={nextHour === null}
            onClick={() => goToHour(nextHour)}
          />
        </div>
      </div>

      {/* One cell per hour, filled where the backend returned a forecast. */}
      <div>
        <div className="flex h-2.5 gap-px" aria-hidden="true">
          {HOURS.map((value) => (
            <span
              key={value}
              onClick={() => goToHour(value)}
              className={`flex-1 cursor-pointer rounded-xs ${
                hours.withForecast.has(value) ? 'bg-accentSoft' : 'bg-line'
              } ${value === hour ? 'outline-2 outline-ink' : ''}`}
            />
          ))}
        </div>
        <Slider
          style={{ margin: `6px ${cell} 26px` }}
          min={0}
          max={TIMELINE_HOURS}
          marks={MARKS}
          included={false}
          value={hour ?? 0}
          onChange={goToHour}
          tooltip={{ open: false }}
          ariaLabelForHandle="Hours after departure"
          ariaValueTextFormatterForHandle={(value) => `Hour ${value}`}
        />
      </div>
      <p className="text-sm text-muted">
        {hours.withForecast.size > 0 && 'Blue hours have a forecast.'}
        {afterTimeline > 0 &&
          ` ${afterTimeline} checkpoints are reached after hour ${TIMELINE_HOURS}. You can still select them on the map.`}
      </p>
    </div>
  )
}
