import { useMap } from '@vis.gl/react-maplibre'
import { useEffect } from 'react'

/**
 * Shows bounds, and keeps them in view when the map changes size, until the
 * user moves the map. New bounds (a different object) start again.
 */
export default function FitBounds({ bounds, padding = 60 }) {
  const { current: map } = useMap()

  useEffect(() => {
    if (!map || !bounds) return undefined
    let userMoved = false
    const fit = (duration) => map.fitBounds(bounds, { padding, maxZoom: 8, duration })
    const onResize = () => !userMoved && fit(0)
    // Only movements made by the user carry an originalEvent.
    const onMove = (event) => {
      if (event.originalEvent && event.originalEvent.type !== 'resize') userMoved = true
    }
    fit(600)
    map.on('resize', onResize)
    map.on('movestart', onMove)
    return () => {
      map.off('resize', onResize)
      map.off('movestart', onMove)
    }
  }, [map, bounds, padding])

  return null
}
