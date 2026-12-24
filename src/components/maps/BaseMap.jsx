import { AttributionControl, Map, NavigationControl } from '@vis.gl/react-maplibre'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useState } from 'react'
import { MAP_STYLE_URLS } from '../../config/env'
import { useTheme } from '../../hooks/ui/useTheme'

maplibregl.setWorkerUrl(workerUrl)

const CONTINENTAL_US = [
  [-125, 24],
  [-66, 50],
]

/**
 * Interactive background map. Routes and markers are passed as children.
 * bounds is the first view; other props go to the map.
 */
export default function BaseMap({ children, bounds = CONTINENTAL_US, padding = 16, ...mapProps }) {
  const { name } = useTheme()
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative h-full w-full bg-canvas">
      <Map
        mapLib={maplibregl}
        mapStyle={MAP_STYLE_URLS[name]}
        initialViewState={{ bounds, fitBoundsOptions: { padding } }}
        attributionControl={false}
        dragRotate={false}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ width: '100%', height: '100%' }}
        {...mapProps}
      >
        <NavigationControl position="top-right" showCompass={false} />
        <AttributionControl position="bottom-right" compact />
        {children}
      </Map>
      {failed && !loaded && (
        <p
          role="alert"
          className="absolute inset-x-4 top-4 mx-auto max-w-sm rounded-lg border border-line bg-raised p-3"
        >
          The background map could not be loaded. Check your internet connection and
          VITE_MAP_STYLE_URL.
        </p>
      )}
    </div>
  )
}
