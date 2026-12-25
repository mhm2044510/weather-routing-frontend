import { formatDateTime } from './dateUtils'

export function listCheckpoints(checkpoints) {
  const numbers = checkpoints.map((item) => item.sequenceNumber)
  if (numbers.length === 1) return `Checkpoint ${numbers[0]}`
  const consecutive = numbers.at(-1) - numbers[0] === numbers.length - 1
  if (consecutive && numbers.length > 2) return `Checkpoints ${numbers[0]} to ${numbers.at(-1)}`
  return numbers.length > 6 ? `${numbers.length} checkpoints` : `Checkpoints ${numbers.join(', ')}`
}

/** What the map shows, in one or two sentences. */
export function describeWeather(
  { hour, forecastTime, field, missing, reached, lastArrivalHour },
  total,
  timeZone,
) {
  const label = field.label.toLowerCase()
  const gap = missing.length ? ` ${listCheckpoints(missing)}: no ${label} forecast.` : ''
  if (missing.length === total) {
    return hour === null
      ? `No data. No checkpoint has a ${label} forecast for its arrival.`
      : `No data. The backend has no ${label} forecast for ${formatDateTime(forecastTime, timeZone)}.`
  }
  if (hour === null) {
    return `Each checkpoint shows the forecast for the hour the truck arrives.${gap}`
  }
  const shown = `Forecast for ${formatDateTime(forecastTime, timeZone)} at ${
    missing.length ? total - missing.length : 'all'
  } ${missing.length ? `of ${total} ` : `${total} `}checkpoints.${gap}`
  if (reached.length) return `${shown} The truck reaches ${listCheckpoints(reached)} in this hour.`
  return hour > lastArrivalHour ? `${shown} The truck has already arrived.` : shown
}
