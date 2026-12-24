import { Layer, Source } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { useTheme } from '../../hooks/ui/useTheme'
import { toRouteFeatures } from '../../utils/geojson'

export const ROUTE_HIT_LAYER = 'route-hit'

const round = { 'line-cap': 'round', 'line-join': 'round' }

/** Routes drawn from the backend's own geometry. quiet leaves the colour to other layers. */
export default function RouteLayers({ routes, selectedRouteId, quiet = false }) {
  const { palette } = useTheme()
  const data = useMemo(() => toRouteFeatures(routes), [routes])
  const selected = ['==', ['get', 'routeId'], selectedRouteId ?? -1]
  return (
    <Source id="routes" type="geojson" data={data}>
      <Layer
        id="route-others"
        type="line"
        filter={['!', selected]}
        layout={round}
        paint={{ 'line-color': palette.routeOther, 'line-width': 4, 'line-dasharray': [1, 1.6] }}
      />
      <Layer
        id="route-recommended"
        type="line"
        filter={['get', 'isRecommended']}
        layout={{ ...round, visibility: quiet ? 'none' : 'visible' }}
        paint={{ 'line-color': palette.ink, 'line-width': 9 }}
      />
      <Layer
        id="route-recommended-center"
        type="line"
        filter={['all', ['get', 'isRecommended'], ['!', selected]]}
        layout={round}
        paint={{ 'line-color': palette.routeCenter, 'line-width': 5 }}
      />
      <Layer
        id="route-selected"
        type="line"
        filter={selected}
        layout={round}
        paint={{
          'line-color': quiet ? palette.routeOther : palette.accent,
          'line-width': quiet ? 3 : 5,
        }}
      />
      {/* Invisible and wide, so that a thin line is easy to click. */}
      <Layer
        id={ROUTE_HIT_LAYER}
        type="line"
        paint={{ 'line-color': '#000', 'line-opacity': 0, 'line-width': 18 }}
      />
    </Source>
  )
}
