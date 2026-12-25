import CheckpointDetails from '../../components/checkpoints/CheckpointDetails'
import CheckpointLayers from '../../components/maps/CheckpointLayers'
import MapLegend from '../../components/maps/MapLegend'
import TripMap from '../../components/maps/TripMap'
import RiskLayerPicker from '../../components/weather/RiskLayerPicker'
import WeatherTimeline from '../../components/weather/WeatherTimeline'
import { RISK_TYPES } from '../../config/riskLevels'
import { useWeatherTimeline } from '../../hooks/ui/useWeatherTimeline'

export default function MapArea({ results, ui }) {
  const { trip, routes, route, checkpoints, checkpoint, chooseCheckpoint } = results
  const timeline = useWeatherTimeline(checkpoints)
  const layerName = RISK_TYPES.find(({ key }) => key === ui.riskLayer).label

  const details = checkpoint && (
    <CheckpointDetails
      checkpoint={checkpoint}
      total={checkpoints.length}
      timeZone={ui.displayTimeZone}
      onClose={() => chooseCheckpoint(null)}
    />
  )

  return (
    <div className="flex min-w-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <section aria-label="Map" className="relative h-[55dvh] lg:h-auto lg:min-h-0 lg:flex-1">
          <TripMap
            routes={routes}
            hiddenRouteIds={ui.hiddenRouteIds}
            route={route}
            originName={trip.data?.origin ?? 'Origin'}
            destinationName={trip.data?.destination ?? 'Destination'}
            onSelectRoute={ui.selectRoute}
            onSelectCheckpoint={chooseCheckpoint}
            checkpointLayer={
              <CheckpointLayers
                checkpoints={checkpoints}
                riskLayer={ui.riskLayer}
                selectedId={checkpoint?.checkpointId}
                highlightedIds={timeline.highlightedIds}
              />
            }
          />
          <div className="absolute top-3 left-3">
            <RiskLayerPicker value={ui.riskLayer} onChange={ui.setRiskLayer} />
          </div>
          <div className="absolute bottom-3 left-3 hidden sm:block">
            <MapLegend
              title={`${layerName} risk`}
              routes={routes.filter((item) => !ui.hiddenRouteIds.includes(item.routeId))}
            />
          </div>
        </section>
        {checkpoints.length > 0 && (
          <section
            aria-label="Weather timeline"
            className="border-y border-line bg-surface px-4 py-3"
          >
            <WeatherTimeline
              groups={timeline.groups}
              index={timeline.index}
              withoutForecast={timeline.withoutForecast}
              riskLayer={ui.riskLayer}
              timeZone={ui.displayTimeZone}
              onChange={timeline.goTo}
            />
          </section>
        )}
        {details && <div className="p-3 lg:max-h-72 lg:overflow-y-auto xl:hidden">{details}</div>}
      </div>
      {details && (
        <div className="hidden w-80 shrink-0 overflow-y-auto border-l border-line p-3 xl:block">
          {details}
        </div>
      )}
    </div>
  )
}
