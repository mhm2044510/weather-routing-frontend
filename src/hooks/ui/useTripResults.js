import { useEffect, useMemo } from 'react'
import { useTripUIStore } from '../../store/useTripUIStore'
import { useTrip } from '../queries/useTrip'
import { useTripCheckpoints } from '../queries/useTripCheckpoints'
import { useTripRoutes } from '../queries/useTripRoutes'

/** Joins the three requests of a trip with what the user has selected. */
export function useTripResults(tripId) {
  const trip = useTrip(tripId)
  const routesQuery = useTripRoutes(tripId)
  const checkpointsQuery = useTripCheckpoints(tripId)

  const selectedRouteId = useTripUIStore((state) => state.selectedRouteId)
  const selectedCheckpointId = useTripUIStore((state) => state.selectedCheckpointId)
  const setCheckpoint = useTripUIStore((state) => state.selectCheckpoint)
  const resetTrip = useTripUIStore((state) => state.resetTrip)

  // Selections belong to one trip.
  useEffect(() => resetTrip, [tripId, resetTrip])

  const routes = useMemo(() => routesQuery.data?.routes ?? [], [routesQuery.data])
  const route =
    routes.find((item) => item.routeId === selectedRouteId) ??
    routes.find((item) => item.isRecommended) ??
    routes[0] ??
    null

  const checkpoints = useMemo(
    () =>
      checkpointsQuery.data?.routes.find((item) => item.routeId === route?.routeId)?.checkpoints ??
      [],
    [checkpointsQuery.data, route?.routeId],
  )
  const checkpoint = checkpoints.find((item) => item.checkpointId === selectedCheckpointId) ?? null

  // The timeline follows the checkpoint, so both change together.
  const chooseCheckpoint = (id) => {
    const next = checkpoints.find((item) => item.checkpointId === id)
    setCheckpoint(next?.checkpointId ?? null, next?.weatherForecast?.forecastTime ?? null)
  }

  return {
    tripId,
    trip,
    routesQuery,
    checkpointsQuery,
    routes,
    route,
    checkpoints,
    checkpoint,
    chooseCheckpoint,
  }
}
