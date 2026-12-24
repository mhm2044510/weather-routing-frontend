const HOUR = 3_600_000

/** Whole hours since departure. Hour 0 is the first hour of the trip. */
export function tripHour(time, departure) {
  return Math.floor((Date.parse(time) - Date.parse(departure)) / HOUR)
}

// The backend gives each checkpoint the forecast of the next full hour after arrival.
const nextFullHour = (time) => new Date(Math.ceil(Date.parse(time) / HOUR) * HOUR).toISOString()

/** The trip hour of a checkpoint: from its real forecast time, or else its arrival. */
export function checkpointHour({ weatherForecast, estimatedArrival }, departure) {
  if (weatherForecast) return tripHour(weatherForecast.forecastTime, departure)
  return estimatedArrival ? tripHour(nextFullHour(estimatedArrival), departure) : null
}

/** Which checkpoints have a forecast, or lack one, in each hour of the trip. */
export function groupByTripHour(checkpoints, departure) {
  const withForecast = new Map()
  const withoutForecast = new Map()
  for (const checkpoint of checkpoints) {
    const hour = checkpointHour(checkpoint, departure)
    if (hour === null) continue
    const target = checkpoint.weatherForecast ? withForecast : withoutForecast
    target.set(hour, [...(target.get(hour) ?? []), checkpoint])
  }
  const hours = [...withForecast.keys(), ...withoutForecast.keys()]
  return { withForecast, withoutForecast, lastHour: hours.length ? Math.max(...hours) : null }
}
