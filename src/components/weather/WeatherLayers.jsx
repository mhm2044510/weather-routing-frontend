import { Layer, Source } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { NO_VALUE_COLOR } from '../../config/weatherFields'
import { useTheme } from '../../hooks/ui/useTheme'
import { formatNumber } from '../../utils/formatters'
import { toBandFeatures, toWeatherFeatures } from '../../utils/geojson'
import { buildBand } from '../../utils/weatherBand'
import { mixColors, radiusLimit } from '../../utils/weatherScale'
import { CHECKPOINT_LAYER } from '../maps/CheckpointLayers'

const ZOOMS = [3, 4, 5, 6, 7, 8, 9, 10]
const SMALLEST_DOT = 2.5
const BAND_WIDTH = ['interpolate', ['linear'], ['zoom'], 3, 9, 6, 16, 10, 26]
const CASING_WIDTH = ['interpolate', ['linear'], ['zoom'], 3, 12, 6, 19, 10, 29]
const ROUND = { 'line-cap': 'round', 'line-join': 'round' }

/**
 * The checkpoints with their forecast, on a band whose colours in between are
 * estimated. values has one number per checkpoint, or null without a forecast.
 */
export default function WeatherLayers({
  coordinates,
  checkpoints,
  values,
  field,
  highest,
  selectedId,
}) {
  const { name, palette } = useTheme()

  const { band, points } = useMemo(() => {
    const colorOf = (value) =>
      value === null
        ? NO_VALUE_COLOR
        : mixColors(field.ramp[name], highest > 0 ? value / highest : 0)
    const valueOf = new Map(checkpoints.map((item, i) => [item.checkpointId, values[i]]))
    return {
      band: toBandFeatures(buildBand(coordinates, checkpoints, values), colorOf),
      points: toWeatherFeatures(checkpoints, ({ checkpointId }) => {
        const value = valueOf.get(checkpointId)
        return {
          hasValue: value !== null,
          selected: checkpointId === selectedId,
          color: colorOf(value),
          label:
            value === null ? 'no forecast' : `${field.label} ${formatNumber(value, field.unit)}`,
        }
      }),
    }
  }, [coordinates, checkpoints, values, field, highest, selectedId, name])

  // The dots stay apart at every zoom, so that the real forecasts stand out.
  const [first, second] = checkpoints
  const dotSize = ZOOMS.flatMap((zoom) => {
    const limit = second
      ? radiusLimit(second.distanceFromStart - first.distanceFromStart, first.latitude, zoom)
      : Infinity
    const size = Math.max(Math.min(6, limit), SMALLEST_DOT)
    return [zoom, ['case', ['get', 'selected'], Math.max(size, 9), size]]
  })

  return (
    <>
      <Source id="weather-band" type="geojson" data={band} tolerance={0}>
        <Layer
          id="weather-band-casing"
          type="line"
          layout={ROUND}
          paint={{ 'line-color': palette.canvas, 'line-width': CASING_WIDTH }}
        />
        <Layer
          id="weather-band"
          type="line"
          filter={['get', 'hasValue']}
          layout={ROUND}
          paint={{ 'line-color': ['get', 'color'], 'line-width': BAND_WIDTH }}
        />
        {/* Thin and grey, so that a gap never looks like a low value. */}
        <Layer
          id="weather-band-missing"
          type="line"
          filter={['!', ['get', 'hasValue']]}
          layout={ROUND}
          paint={{ 'line-color': NO_VALUE_COLOR, 'line-width': 3 }}
        />
      </Source>
      <Source id="weather" type="geojson" data={points}>
        <Layer
          id={CHECKPOINT_LAYER}
          type="circle"
          layout={{ 'circle-sort-key': ['case', ['get', 'selected'], 1, 0] }}
          paint={{
            // Hollow without a forecast.
            'circle-color': ['case', ['get', 'hasValue'], ['get', 'color'], palette.canvas],
            'circle-radius': ['interpolate', ['linear'], ['zoom'], ...dotSize],
            'circle-stroke-color': ['case', ['get', 'hasValue'], palette.ink, NO_VALUE_COLOR],
            'circle-stroke-width': ['case', ['get', 'selected'], 3, 1.25],
          }}
        />
      </Source>
    </>
  )
}
