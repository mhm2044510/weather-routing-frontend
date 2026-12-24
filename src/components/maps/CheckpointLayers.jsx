import { Layer, Source } from '@vis.gl/react-maplibre'
import { useMemo } from 'react'
import { riskAppearance } from '../../config/riskLevels'
import { useTheme } from '../../hooks/ui/useTheme'
import { toCheckpointFeatures } from '../../utils/geojson'

export const CHECKPOINT_LAYER = 'checkpoints'
const MANY_CHECKPOINTS = 40

/** Points only. The backend has no weather between them, so nothing is drawn there. */
export default function CheckpointLayers({ checkpoints, riskLayer, selectedId, highlightedIds }) {
  const { palette } = useTheme()
  const data = useMemo(
    () =>
      toCheckpointFeatures(checkpoints, {
        appearanceOf: (item) => riskAppearance(item.risk, riskLayer),
        selectedId,
        highlightedIds,
      }),
    [checkpoints, riskLayer, selectedId, highlightedIds],
  )
  // Smaller dots while zoomed out, so that close checkpoints stay apart.
  const small = checkpoints.length > MANY_CHECKPOINTS
  const radius = (scale) => [
    'case',
    ['get', 'selected'],
    12 * scale,
    ['get', 'highlighted'],
    9 * scale,
    7 * scale,
  ]
  return (
    <Source id="checkpoints" type="geojson" data={data}>
      <Layer
        id={CHECKPOINT_LAYER}
        type="circle"
        layout={{
          'circle-sort-key': ['case', ['get', 'selected'], 2, ['get', 'highlighted'], 1, 0],
        }}
        paint={{
          'circle-color': ['get', 'color'],
          'circle-radius': small
            ? ['interpolate', ['linear'], ['zoom'], 5, radius(0.5), 8, radius(1)]
            : radius(1),
          'circle-stroke-color': [
            'case',
            ['any', ['get', 'selected'], ['get', 'highlighted']],
            palette.ink,
            '#0a1424', // dark in both themes, so that every risk colour has an edge
          ],
          'circle-stroke-width': ['case', ['get', 'selected'], 3, small ? 1 : 2],
        }}
      />
    </Source>
  )
}
