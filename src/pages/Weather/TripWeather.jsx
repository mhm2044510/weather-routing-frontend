import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import { useTripResults } from '../../hooks/ui/useTripResults'
import { useTripUIStore } from '../../store/useTripUIStore'
import WeatherHeatmap from '../TripResults/WeatherHeatmap'

/** The Weather Heatmap of the trip results, for a trip chosen from the list. */
export default function TripWeather({ tripId }) {
  const results = useTripResults(tripId)
  const ui = useTripUIStore()
  const { routesQuery, route } = results

  if (routesQuery.isPending) return <LoadingArea label="Loading the trip" />
  if (routesQuery.error) {
    return (
      <ErrorNotice
        title="This trip could not be loaded"
        message={routesQuery.error.message}
        onRetry={routesQuery.refetch}
        retrying={routesQuery.isFetching}
      />
    )
  }
  if (!route) return <p>This trip was saved without any routes.</p>

  return (
    <section
      aria-label="Weather of the trip"
      className="flex flex-col overflow-hidden rounded-lg border border-line lg:h-[calc(100dvh-15.5rem)] lg:min-h-136"
    >
      <WeatherHeatmap results={results} ui={ui} />
    </section>
  )
}
