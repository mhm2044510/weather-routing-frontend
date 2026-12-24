import { dayKey } from './dateUtils'

/** Group checkpoints by the forecast hour the backend returned for them. */
export function groupByForecastTime(checkpoints) {
  const groups = new Map()
  for (const checkpoint of checkpoints) {
    const time = checkpoint.weatherForecast?.forecastTime
    if (!time) continue
    if (!groups.has(time)) groups.set(time, [])
    groups.get(time).push(checkpoint)
  }
  return [...groups]
    .map(([time, items]) => ({ time, checkpoints: items }))
    .sort((a, b) => Date.parse(a.time) - Date.parse(b.time))
}

/** Split checkpoints by the day of arrival, keeping their order and position. */
export function groupByDay(checkpoints, timeZone) {
  const groups = []
  checkpoints.forEach((checkpoint, index) => {
    const { estimatedArrival } = checkpoint
    const day = estimatedArrival ? dayKey(estimatedArrival, timeZone) : null
    if (!groups.length || groups.at(-1).day !== day) groups.push({ day, stops: [] })
    groups.at(-1).stops.push({ checkpoint, index })
  })
  return groups
}
