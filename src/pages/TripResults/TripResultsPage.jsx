import { Tabs } from 'antd'
import { Link, useParams, useSearchParams } from 'react-router'
import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import SummaryCards from '../../components/routes/SummaryCards'
import TripHeader from '../../components/routes/TripHeader'
import { useTripResults } from '../../hooks/ui/useTripResults'
import { useTripUIStore } from '../../store/useTripUIStore'
import Overview from './Overview'
import WeatherHeatmap from './WeatherHeatmap'

export default function TripResultsPage() {
  const { tripId } = useParams()
  const [params, setParams] = useSearchParams()
  const view = params.get('view') === 'weather' ? 'weather' : 'overview'
  const results = useTripResults(tripId)
  const ui = useTripUIStore()
  const { trip, routesQuery, routes, route } = results

  if (routesQuery.isPending) return <LoadingArea label="Loading the trip" />

  if (routesQuery.error) {
    const missing = routesQuery.error.code === 'TRIP_NOT_FOUND'
    return (
      <div className="flex max-w-xl flex-col gap-4 p-5 md:p-8">
        <h1 className="text-3xl font-semibold">Trip {tripId}</h1>
        <ErrorNotice
          title={missing ? 'This trip does not exist' : 'The routes could not be loaded'}
          message={
            missing
              ? 'Check the address, or choose a trip from the history.'
              : `${routesQuery.error.message} The trip is saved, so you do not need to plan it again.`
          }
          onRetry={missing ? undefined : routesQuery.refetch}
          retrying={routesQuery.isFetching}
        />
        <Link to="/history" className="text-accentSoft underline underline-offset-4">
          Trip history
        </Link>
      </div>
    )
  }

  if (!route) {
    return <p className="p-5 md:p-8">This trip was saved without any routes.</p>
  }

  return (
    <div className="flex flex-col lg:h-full">
      <div className="flex flex-col gap-3 px-4 pt-4 pb-1">
        <TripHeader
          tripId={tripId}
          trip={trip.data}
          timeZone={ui.displayTimeZone}
          onTimeZoneChange={ui.setDisplayTimeZone}
        />
        <SummaryCards
          routes={routes}
          route={route}
          maxRoutes={routesQuery.data.routeLimits.maxRoutes}
        />
      </div>
      <Tabs
        className="px-4!"
        tabBarStyle={{ margin: 0 }}
        activeKey={view}
        onChange={(key) => setParams(key === 'weather' ? { view: key } : {}, { replace: true })}
        items={[
          { key: 'overview', label: 'Overview' },
          { key: 'weather', label: 'Weather Heatmap' },
        ]}
      />
      {view === 'weather' ? (
        <WeatherHeatmap results={results} ui={ui} />
      ) : (
        <Overview results={results} ui={ui} />
      )}
    </div>
  )
}
