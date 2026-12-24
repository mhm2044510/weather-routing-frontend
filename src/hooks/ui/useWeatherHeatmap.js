import { useMemo } from 'react'
import { TIMELINE_HOURS, WEATHER_FIELDS } from '../../config/weatherFields'
import { useTripUIStore } from '../../store/useTripUIStore'
import { checkpointHour, groupByTripHour } from '../../utils/weatherHours'
import { highestValue } from '../../utils/weatherScale'

const NONE = []

/** Weather field, trip hour and matching checkpoints of the Weather heatmap tab. */
export function useWeatherHeatmap({ trip, checkpointsQuery, checkpoints, chooseCheckpoint }) {
  const fieldKey = useTripUIStore((state) => state.weatherField)
  const setFieldKey = useTripUIStore((state) => state.setWeatherField)
  const hour = useTripUIStore((state) => state.weatherHour) // null shows the whole route
  const setHour = useTripUIStore((state) => state.setWeatherHour)

  const field = WEATHER_FIELDS.find(({ key }) => key === fieldKey)
  const allRoutes = checkpointsQuery.data?.routes ?? NONE
  const highest = useMemo(() => highestValue(allRoutes, fieldKey), [allRoutes, fieldKey])

  // The first checkpoint is the origin, so its arrival is the departure too.
  const departure = trip.data?.departureDateTime ?? checkpoints[0]?.estimatedArrival ?? null
  const hours = useMemo(() => groupByTripHour(checkpoints, departure), [checkpoints, departure])

  const matching = hour === null ? checkpoints : (hours.withForecast.get(hour) ?? NONE)
  const activeIds = useMemo(() => new Set(matching.map((item) => item.checkpointId)), [matching])

  const availableHours = useMemo(
    () => [...hours.withForecast.keys()].filter((value) => value <= TIMELINE_HOURS),
    [hours],
  )

  const goToHour = (next) => {
    setHour(next)
    const first = next === null ? null : hours.withForecast.get(next)?.[0]
    chooseCheckpoint(first?.checkpointId ?? null)
  }

  /** Select a checkpoint. While one hour is shown, the timeline follows it. */
  const selectCheckpoint = (id) => {
    const next = checkpoints.find((item) => item.checkpointId === id)
    if (hour !== null && next) {
      const itsHour = checkpointHour(next, departure)
      setHour(itsHour !== null && itsHour <= TIMELINE_HOURS ? itsHour : null)
    }
    chooseCheckpoint(id)
  }

  return {
    field,
    setFieldKey,
    highest,
    departure,
    hour,
    hours,
    matching,
    activeIds,
    goToHour,
    selectCheckpoint,
    previousHour: availableHours.filter((value) => value < (hour ?? 0)).at(-1) ?? null,
    nextHour: availableHours.find((value) => value > (hour ?? -1)) ?? null,
    afterTimeline: checkpoints.filter(
      (item) => (checkpointHour(item, departure) ?? 0) > TIMELINE_HOURS,
    ).length,
  }
}
