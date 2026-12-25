import { Popup } from '@vis.gl/react-maplibre'
import { useMemo, useState } from 'react'
import { boundsOf } from '../../utils/geojson'
import BaseMap from './BaseMap'
import { CHECKPOINT_LAYER } from './CheckpointLayers'
import FitBounds from './FitBounds'
import PlaceMarker from './PlaceMarker'
import RouteNumbers from './RouteNumbers'
import RouteLayers, { ROUTE_HIT_LAYER } from './RouteLayers'

// Room for the layer picker on top and the city labels.
const PADDING = { top: 105, bottom: 40, left: 55, right: 55 }

/** checkpointLayer draws the checkpoints and must use the id CHECKPOINT_LAYER. */
export default function TripMap({
  routes,
  hiddenRouteIds,
  route,
  checkpointLayer,
  quietRoutes = false,
  originName,
  destinationName,
  onSelectRoute,
  onSelectCheckpoint,
}) {
  const [hover, setHover] = useState(null)
  const visible = useMemo(
    () => routes.filter((item) => !hiddenRouteIds.includes(item.routeId)),
    [routes, hiddenRouteIds],
  )
  const bounds = useMemo(
    () => boundsOf(routes.flatMap((item) => item.geometry.coordinates)) ?? undefined,
    [routes],
  )
  const line = route.geometry.coordinates
  const [start, end] = [line[0], line[line.length - 1]]

  const handleClick = ({ features = [] }) => {
    const point = features.find((item) => item.layer.id === CHECKPOINT_LAYER)
    if (point) onSelectCheckpoint(point.properties.checkpointId)
    else if (features[0] && features[0].properties.routeId !== route.routeId) {
      onSelectRoute(features[0].properties.routeId)
    }
  }

  const handleMove = ({ features = [] }) => {
    const point = features.find((item) => item.layer.id === CHECKPOINT_LAYER)
    const unchanged =
      point?.properties.checkpointId === hover?.checkpointId &&
      Boolean(features[0]) === Boolean(hover)
    if (unchanged) return
    setHover(
      point
        ? { ...point.properties, coordinates: point.geometry.coordinates }
        : features[0]
          ? { onRoute: true }
          : null,
    )
  }

  return (
    <BaseMap
      bounds={bounds}
      padding={PADDING}
      interactiveLayerIds={[CHECKPOINT_LAYER, ROUTE_HIT_LAYER]}
      cursor={hover ? 'pointer' : 'grab'}
      onClick={handleClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setHover(null)}
    >
      <FitBounds bounds={bounds} padding={PADDING} />
      <RouteLayers routes={visible} selectedRouteId={route.routeId} quiet={quietRoutes} />
      {visible.includes(route) && checkpointLayer}
      {visible.length > 1 && <RouteNumbers routes={visible} onSelect={onSelectRoute} />}
      <PlaceMarker longitude={start[0]} latitude={start[1]} letter="A" name={originName} />
      <PlaceMarker longitude={end[0]} latitude={end[1]} letter="B" name={destinationName} />
      {hover?.coordinates && (
        <Popup
          longitude={hover.coordinates[0]}
          latitude={hover.coordinates[1]}
          offset={16}
          closeButton={false}
          closeOnClick={false}
          className="map-tooltip"
        >
          Checkpoint {hover.sequenceNumber}: {hover.label}
        </Popup>
      )}
    </BaseMap>
  )
}
