const feature = (geometry, properties) => ({ type: 'Feature', geometry, properties })
const collection = (features) => ({ type: 'FeatureCollection', features })

export function toRouteFeatures(routes) {
  return collection(
    routes.map(({ geometry, routeId, isRecommended }) =>
      feature(geometry, { routeId, isRecommended }),
    ),
  )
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
