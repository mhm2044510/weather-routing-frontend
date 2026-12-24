import { Layer, Source } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { NO_VALUE_COLOR } from '../../config/weatherFields'
import { useTheme } from '../../hooks/ui/useTheme'
import { formatNumber } from '../../utils/formatters'
import { toWeatherFeatures } from '../../utils/geojson'
import { mixColors, radiusLimit } from '../../utils/weatherScale'
import { CHECKPOINT_LAYER } from '../maps/CheckpointLayers'

const ZOOMS = [3, 4, 5, 6, 7, 8, 9, 10]
const SMALLEST_DOT = 2.5

/**
 * Translucent circles at the checkpoints, larger and stronger for higher values.
 * Nothing is drawn in between, because the backend has no weather there.
 */
export default function WeatherLayers({ checkpoints, field, highest, activeIds, selectedId }) {
  const { name, palette } = useTheme()

  const data = useMemo(
    () =>
      toWeatherFeatures(checkpoints, (item) => {
        const value = item.weatherForecast?.[field.key] ?? null
        const share = highest > 0 && value !== null ? value / highest : 0
        return {
          share,
          hasValue: value !== null,
          active: activeIds.has(item.checkpointId),
          selected: item.checkpointId === selectedId,
          color: value === null ? NO_VALUE_COLOR : mixColors(field.ramp[name], share),
          label:
            value === null ? 'no forecast' : `${field.label} ${formatNumber(value, field.unit)}`,
        }
      }),
    [checkpoints, field, highest, activeIds, selectedId, name],
  )

  // Circles stay apart at every zoom, so they never look like a continuous surface.
  const [first, second] = checkpoints
  const atEveryZoom = (size, smallest = 0) => [
    'interpolate',
    ['linear'],
    ['zoom'],
    ...ZOOMS.flatMap((zoom) => {
      const limit = second
        ? radiusLimit(second.distanceFromStart - first.distanceFromStart, first.latitude, zoom)
        : Infinity
      return [zoom, size(Math.min(Math.max(limit, smallest), 100))]
    }),
  ]
  const halo = (limit) => ['min', limit, ['+', 9, ['*', 20, ['get', 'share']]]]
  const dot = (limit) => [
    'case',
    ['get', 'selected'],
    Math.max(7, Math.min(10, limit)),
    ['get', 'active'],
    Math.min(7, limit),
    Math.min(4.5, limit),
  ]
  const shown = ['all', ['get', 'active'], ['get', 'hasValue']]

  return (
    <Source id="weather" type="geojson" data={data}>
      <Layer
        id="weather-halo"
        type="circle"
        filter={shown}
        paint={{
          'circle-color': ['get', 'color'],
          'circle-opacity': 0.45,
          'circle-radius': atEveryZoom(halo),
        }}
      />
      <Layer
        id={CHECKPOINT_LAYER}
        type="circle"
        layout={{ 'circle-sort-key': ['case', ['get', 'selected'], 2, ['get', 'active'], 1, 0] }}
        paint={{
          // Hollow: no forecast, or a forecast for another hour.
          'circle-color': ['case', shown, ['get', 'color'], palette.canvas],
          'circle-radius': atEveryZoom(dot, SMALLEST_DOT),
          'circle-stroke-color': [
            'case',
            ['get', 'selected'],
            palette.ink,
            shown,
            palette.canvas,
            NO_VALUE_COLOR,
          ],
          'circle-stroke-width': ['case', ['get', 'selected'], 3, 1],
        }}
      />
    </Source>
  )
}
