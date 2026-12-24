import { useMemo } from 'react'
import { boundsOf } from '../../utils/geojson'
import BaseMap from './BaseMap'
import FitBounds from './FitBounds'
import PlaceMarker from './PlaceMarker'

/** Shows the cities chosen in the form. */
export default function PlanningMap({ origin, destination }) {
  const bounds = useMemo(
    () => boundsOf([origin, destination].filter(Boolean).map((c) => [c.longitude, c.latitude])),
    [origin, destination],
  )
  return (
    <BaseMap>
      <FitBounds bounds={bounds} padding={120} />
      {origin && <PlaceMarker {...origin} letter="A" />}
      {destination && <PlaceMarker {...destination} letter="B" />}
    </BaseMap>
  )
}
