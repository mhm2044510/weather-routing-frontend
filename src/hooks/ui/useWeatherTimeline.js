import { useMemo } from 'react'
import { useTripUIStore } from '../../store/useTripUIStore'
import { groupByForecastTime } from '../../utils/timeline'

/** Moves through the forecast times that the backend returned for one route. */
export function useWeatherTimeline(checkpoints) {
  const time = useTripUIStore((state) => state.timelineTime)
  const selectCheckpoint = useTripUIStore((state) => state.selectCheckpoint)

  const groups = useMemo(() => groupByForecastTime(checkpoints), [checkpoints])
  const index = groups.findIndex((group) => group.time === time)
  const highlightedIds = useMemo(
    () => new Set(groups[index]?.checkpoints.map((item) => item.checkpointId)),
    [groups, index],
  )

  return {
    groups,
    index, // -1 until a time is selected
    highlightedIds,
    withoutForecast: checkpoints.filter((item) => !item.weatherForecast).length,
    goTo: (next) => {
      const group = groups[next]
      if (group) selectCheckpoint(group.checkpoints[0].checkpointId, group.time)
    },
  }
}
