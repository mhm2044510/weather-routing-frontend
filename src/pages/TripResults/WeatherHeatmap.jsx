import { useMemo } from 'react'
import CheckpointDetails from '../../components/checkpoints/CheckpointDetails'
import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import TripMap from '../../components/maps/TripMap'
import HeatmapToolbar from '../../components/weather/HeatmapToolbar'
import HourTimeline from '../../components/weather/HourTimeline'
import WeatherLayers from '../../components/weather/WeatherLayers'
import WeatherLegend from '../../components/weather/WeatherLegend'
import { useWeatherHeatmap } from '../../hooks/ui/useWeatherHeatmap'

const NONE_HIDDEN = []

export default function WeatherHeatmap({ results, ui }) {
  const { trip, routes, route, checkpoints, checkpoint, checkpointsQuery } = results
  const heatmap = useWeatherHeatmap(results)
  const shownRoutes = useMemo(() => [route], [route])
  const legend = (
    <WeatherLegend
      field={heatmap.field}
      highest={heatmap.highest}
      singleHour={heatmap.hour !== null}
    />
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <HeatmapToolbar
        routes={routes}
        routeId={route.routeId}
        onRouteChange={ui.selectRoute}
        fieldKey={heatmap.field.key}
        onFieldChange={heatmap.setFieldKey}
      />
      <div className="flex min-h-0 flex-1 flex-col border-t border-line lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col">
          <section
            aria-label="Weather map"
            className="relative h-[55dvh] lg:h-auto lg:min-h-0 lg:flex-1"
          >
            <TripMap
              routes={shownRoutes}
              hiddenRouteIds={NONE_HIDDEN}
              route={route}
              quietRoutes
              originName={trip.data?.origin ?? 'Origin'}
              destinationName={trip.data?.destination ?? 'Destination'}
              onSelectRoute={ui.selectRoute}
              onSelectCheckpoint={heatmap.selectCheckpoint}
              checkpointLayer={
                <WeatherLayers
                  checkpoints={checkpoints}
                  field={heatmap.field}
                  highest={heatmap.highest}
                  activeIds={heatmap.activeIds}
                  selectedId={checkpoint?.checkpointId}
                />
              }
            />
            {checkpoints.length > 0 && (
              <div className="absolute bottom-3 left-3 hidden sm:block">{legend}</div>
            )}
          </section>
          {checkpoints.length > 0 && (
            <section
              aria-label="Forecast timeline"
              className="flex flex-col gap-3 border-t border-line bg-surface px-4 py-3"
            >
              <HourTimeline heatmap={heatmap} timeZone={ui.displayTimeZone} />
              <div className="sm:hidden">{legend}</div>
            </section>
          )}
        </div>
        <aside
          aria-label="Checkpoint weather"
          className="shrink-0 border-line p-3 lg:w-80 lg:overflow-y-auto lg:border-l"
        >
          {checkpointsQuery.isPending ? (
            <LoadingArea label="Loading the weather" />
          ) : checkpointsQuery.error ? (
            <ErrorNotice
              title="The weather could not be loaded"
              message={`${checkpointsQuery.error.message} The trip is saved, and its route is still shown.`}
              onRetry={checkpointsQuery.refetch}
              retrying={checkpointsQuery.isFetching}
            />
          ) : checkpoint ? (
            <CheckpointDetails
              checkpoint={checkpoint}
              total={checkpoints.length}
              timeZone={ui.displayTimeZone}
              onClose={() => heatmap.selectCheckpoint(null)}
            />
          ) : (
            <p className="rounded-lg border border-line bg-surface p-4 text-muted">
              Select a checkpoint on the map, or move the timeline, to see its weather.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}
