const feature = (geometry, properties) => ({ type: 'Feature', geometry, properties })
const collection = (features) => ({ type: 'FeatureCollection', features })

/** colorOf returns the colour of a route number. */
export function toRouteFeatures(routes, colorOf) {
  return collection(
    routes.map(({ geometry, routeId, routeNumber, isRecommended }) =>
      feature(geometry, { routeId, isRecommended, color: colorOf(routeNumber) }),
    ),
  )
}

const LABEL_CANDIDATES = 40

/** The point of a line that is farthest from the other lines, to place its label. */
export function labelPosition(line, others) {
  const thin = (points) => {
    const step = Math.max(1, Math.floor(points.length / LABEL_CANDIDATES))
    return points.filter((_, index) => index % step === 0)
  }
  const rest = others.flatMap(thin)
  if (!rest.length) return line[Math.floor(line.length / 2)]
  const gap = ([x, y]) => {
    const shrink = Math.cos((y * Math.PI) / 180)
    return Math.min(...rest.map(([a, b]) => Math.hypot((a - x) * shrink, b - y)))
  }
  return thin(line).reduce((best, point) => (gap(point) > gap(best) ? point : best))
}

/** appearanceOf returns the {label, color} of a checkpoint. */
export function toCheckpointFeatures(checkpoints, { appearanceOf, selectedId, highlightedIds }) {
  return collection(
    checkpoints.map((item) => {
      const { label, color } = appearanceOf(item)
      return feature(
        { type: 'Point', coordinates: [item.longitude, item.latitude] },
        {
          checkpointId: item.checkpointId,
          sequenceNumber: item.sequenceNumber,
          label,
          color,
          selected: item.checkpointId === selectedId,
          highlighted: highlightedIds.has(item.checkpointId),
        },
      )
    }),
  )
}

/** [[west, south], [east, north]] around points given as [longitude, latitude]. */
export function boundsOf(coordinates) {
  if (!coordinates.length) return null
  let [west, south] = coordinates[0]
  let [east, north] = coordinates[0]
  for (const [longitude, latitude] of coordinates) {
    west = Math.min(west, longitude)
    east = Math.max(east, longitude)
    south = Math.min(south, latitude)
    north = Math.max(north, latitude)
  }
  return [
    [west, south],
    [east, north],
  ]
}

/** propertiesOf returns what a map layer needs to draw one checkpoint. */
export function toWeatherFeatures(checkpoints, propertiesOf) {
  return collection(
    checkpoints.map((item) =>
      feature(
        { type: 'Point', coordinates: [item.longitude, item.latitude] },
        {
          checkpointId: item.checkpointId,
          sequenceNumber: item.sequenceNumber,
          ...propertiesOf(item),
        },
      ),
    ),
  )
}

/** colorOf returns the colour of an estimated value, or of a missing one (null). */
export function toBandFeatures(band, colorOf) {
  return collection(
    band.map(({ line, value }) =>
      feature(
        { type: 'LineString', coordinates: line },
        { hasValue: value !== null, color: colorOf(value) },
      ),
    ),
  )
}
