// The backend sends one list per value, with the hours of the trip as positions.
// null means that the forecast is missing. It is never the same as 0.

const isNumber = (value) => typeof value === 'number'

/** Map from checkpoint ID to its hourly lists. */
export function indexByCheckpoint(weather) {
  const items = weather?.routes.flatMap((route) => route.checkpoints) ?? []
  return new Map(items.map((item) => [item.checkpointId, item]))
}

export const forecastTimeOf = (weather, hour) =>
  new Date(Date.parse(weather.firstForecastTime) + hour * 3_600_000).toISOString()

/** The highest value of the given lists. null when they hold no value at all. */
export function highestOf(lists) {
  let highest = null
  for (const list of lists) {
    for (const value of list) {
      if (isNumber(value) && (highest === null || value > highest)) highest = value
    }
  }
  return highest
}

/** For each hour, the highest value among some checkpoints. */
export function highestPerHour(items, key, lastHour) {
  return Array.from({ length: lastHour + 1 }, (_, hour) =>
    highestOf([items.map((item) => item[key][hour])]),
  )
}
