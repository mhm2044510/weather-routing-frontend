import { Marker } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { routeColor } from '../../config/palette'
import { useTheme } from '../../hooks/ui/useTheme'
import { labelPosition } from '../../utils/geojson'

/** The number of each route, where it is farthest from the others. */
export default function RouteNumbers({ routes, onSelect }) {
  const { palette } = useTheme()
  const labels = useMemo(
    () =>
      routes.map((route) => ({
        route,
        position: labelPosition(
          route.geometry.coordinates,
          routes.filter((other) => other !== route).map((other) => other.geometry.coordinates),
        ),
      })),
    [routes],
  )
  return labels.map(({ route, position: [longitude, latitude] }) => (
    <Marker key={route.routeId} longitude={longitude} latitude={latitude}>
      <button
        type="button"
        aria-label={`Select Route ${route.routeNumber}`}
        onClick={(event) => {
          event.stopPropagation()
          onSelect(route.routeId)
        }}
        className="flex size-7 cursor-pointer items-center justify-center rounded-full border-3 bg-surface font-semibold text-ink"
        style={{ borderColor: routeColor(palette, route.routeNumber) }}
      >
        {route.routeNumber}
      </button>
    </Marker>
  ))
}
