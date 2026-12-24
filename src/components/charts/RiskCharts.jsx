import { SERIES } from '../../config/chartStyle'
import RiskGrid from './RiskGrid'
import RouteRiskChart from './RouteRiskChart'
import WeatherChart from './WeatherChart'

const WIND = [{ key: 'windSpeed', label: 'Wind', color: SERIES.wind }]
const PRECIPITATION = [
  { key: 'rainAmount', label: 'Rain', color: SERIES.rain },
  { key: 'snowAmount', label: 'Snow', color: SERIES.snow },
]

export default function RiskCharts({ routes, checkpoints, checkpoint, onSelectCheckpoint }) {
  return (
    <div className="flex flex-col gap-7">
      <RouteRiskChart routes={routes} />
      {checkpoints.length > 0 && (
        <>
          <RiskGrid
            checkpoints={checkpoints}
            selectedId={checkpoint?.checkpointId}
            onSelect={onSelectCheckpoint}
          />
          <WeatherChart
            title="Wind"
            unit="mph"
            series={WIND}
            checkpoints={checkpoints}
            selected={checkpoint}
          />
          <WeatherChart
            title="Rain and snow"
            unit="in/hr"
            series={PRECIPITATION}
            checkpoints={checkpoints}
            selected={checkpoint}
          />
        </>
      )}
    </div>
  )
}
