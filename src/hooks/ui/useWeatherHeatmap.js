import { useMemo } from 'react'
import { TIMELINE_HOURS, WEATHER_FIELDS } from '../../config/weatherFields'
import { useTripUIStore } from '../../store/useTripUIStore'
import {
  forecastTimeOf,
  highestOf,
  highestPerHour,
  indexByCheckpoint,
} from '../../utils/hourlyWeather'
import { groupByTripHour } from '../../utils/weatherHours'
import { useTripWeather } from '../queries/useTripWeather'

const NONE = []

/**
 * Weather field and hour of the Weather heatmap tab, with the value at every
 * checkpoint. hour is null when each checkpoint shows its own hour of arrival.
 */
export function useWeatherHeatmap({ tripId, trip, checkpointsQuery, checkpoints }) {
  const weatherQuery = useTripWeather(tripId)
  const weather = weatherQuery.data
  const fieldKey = useTripUIStore((state) => state.weatherField)
  const setFieldKey = useTripUIStore((state) => state.setWeatherField)
  const chosenHour = useTripUIStore((state) => state.weatherHour)
  const goToHour = useTripUIStore((state) => state.setWeatherHour)

  // Trips saved before the hourly forecasts have only the hours of arrival.
  const hasHourly = weather?.hasHourlyForecasts ?? false
  const hour = hasHourly ? chosenHour : null
  const lastHour = weather?.lastHour ?? TIMELINE_HOURS

  const field = WEATHER_FIELDS.find(({ key }) => key === fieldKey)
  const byCheckpoint = useMemo(() => indexByCheckpoint(weather), [weather])
  const allRoutes = checkpointsQuery.data?.routes ?? NONE

  // One scale for the whole trip, so that colours compare across hours and routes.
  const highest = useMemo(() => {
    const hourly = [...byCheckpoint.values()].map((item) => item[fieldKey])
    const arrivals = allRoutes.map((route) =>
      route.checkpoints.map((item) => item.weatherForecast?.[fieldKey]),
    )
    return highestOf([...hourly, ...arrivals])
  }, [byCheckpoint, allRoutes, fieldKey])

  const values = useMemo(
    () =>
      checkpoints.map((item) =>
        hour === null
          ? (item.weatherForecast?.[fieldKey] ?? null)
          : (byCheckpoint.get(item.checkpointId)?.[fieldKey][hour] ?? null),
      ),
    [checkpoints, byCheckpoint, fieldKey, hour],
  )

  const hourlyHighest = useMemo(() => {
    const items = checkpoints.map((item) => byCheckpoint.get(item.checkpointId)).filter(Boolean)
    return highestPerHour(items, fieldKey, lastHour)
  }, [checkpoints, byCheckpoint, fieldKey, lastHour])

  // The first checkpoint is the origin, so its arrival is the departure too.
  const departure = trip.data?.departureDateTime ?? checkpoints[0]?.estimatedArrival ?? null
  const arrivals = useMemo(() => groupByTripHour(checkpoints, departure), [checkpoints, departure])
  const reached = [
    ...(arrivals.withForecast.get(hour) ?? NONE),
    ...(arrivals.withoutForecast.get(hour) ?? NONE),
  ]

  /** The forecast of the selected hour, for the details of one checkpoint. */
  const forecastOf = (checkpoint) => {
    const item = byCheckpoint.get(checkpoint.checkpointId)
    if (hour === null || !item) return null
    return {
      hour,
      forecastTime: forecastTimeOf(weather, hour),
      windSpeed: item.windSpeed[hour],
      rainAmount: item.rainAmount[hour],
      snowAmount: item.snowAmount[hour],
    }
  }

  return {
    weatherQuery,
    field,
    setFieldKey,
    highest,
    values,
    hasHourly,
    hour,
    lastHour,
    forecastTime: hour === null ? null : forecastTimeOf(weather, hour),
    hourlyHighest,
    missing: checkpoints.filter((_, index) => values[index] === null),
    reached,
    lastArrivalHour: arrivals.lastHour,
    goToHour,
    forecastOf,
  }
}
