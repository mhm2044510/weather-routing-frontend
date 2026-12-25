import { Layer, Source } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { routeColor } from '../../config/palette'
import { useTheme } from '../../hooks/ui/useTheme'
import { toRouteFeatures } from '../../utils/geojson'

export const ROUTE_HIT_LAYER = 'route-hit'

const round = { 'line-cap': 'round', 'line-join': 'round' }

/** One colour per route number, solid for the selected route. Drawn from the backend's own geometry. quiet hides the selected line under another layer. */
export default function RouteLayers({ routes, selectedRouteId, quiet = false }) {
  const { palette } = useTheme()
  const data = useMemo(
    () => toRouteFeatures(routes, (number) => routeColor(palette, number)),
    [routes, palette],
  )
  const selected = ['==', ['get', 'routeId'], selectedRouteId ?? -1]
  return (
    <Source id="routes" type="geojson" data={data}>
      <Layer
        id="route-others"
        type="line"
        filter={['all', ['!', selected], ['!', ['get', 'isRecommended']]]}
        layout={round}
        paint={{ 'line-color': ['get', 'color'], 'line-width': 4, 'line-dasharray': [1, 1.6] }}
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
        paint={{ 'line-color': ['get', 'color'], 'line-width': 4, 'line-dasharray': [1, 1.6] }}
      />
      <Layer
        id="route-selected"
        type="line"
        filter={selected}
        layout={{ ...round, visibility: quiet ? 'none' : 'visible' }}
        paint={{ 'line-color': ['get', 'color'], 'line-width': 5 }}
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
