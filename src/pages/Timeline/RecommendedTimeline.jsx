import { Link } from 'react-router'
import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import RouteTimeline from '../../components/timeline/RouteTimeline'
import { useTripCheckpoints } from '../../hooks/queries/useTripCheckpoints'
import { useTripRoutes } from '../../hooks/queries/useTripRoutes'
import { formatDistance, formatDuration } from '../../utils/formatters'

const LINK = 'text-accentSoft underline underline-offset-4'

export default function RecommendedTimeline({ tripId, trip, timeZone }) {
  const routes = useTripRoutes(tripId)
  const checkpoints = useTripCheckpoints(tripId)
  const failed = [routes, checkpoints].filter((query) => query.error)

  if (failed.length) {
    return (
      <ErrorNotice
        title="This trip could not be loaded"
        message={failed[0].error.message}
        onRetry={() => failed.forEach((query) => query.refetch())}
        retrying={failed.some((query) => query.isFetching)}
      />
    )
  }
  if (!routes.data || !checkpoints.data) return <LoadingArea label="Loading the timeline" />

  const route = routes.data.routes.find((item) => item.isRecommended)
  if (!route) {
    return (
      <div className="rounded-lg border border-line bg-surface p-4 md:p-6">
        <h2 className="text-xl font-semibold">No recommended route</h2>
        <p className="pb-3">
          This trip has no timeline, because none of its routes could be recommended.
        </p>
        <Link to={`/analytics?trip=${tripId}`} className={LINK}>
          See why
        </Link>
      </div>
    )
  }

  const items =
    checkpoints.data.routes.find((item) => item.routeId === route.routeId)?.checkpoints ?? []
  return (
    <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-4 md:p-6">
      <header>
        <h2 className="text-xl font-semibold">Route {route.routeNumber}, recommended</h2>
        <p>
          {formatDuration(route.estimatedTravelTimeMinutes)} with breaks,{' '}
          {formatDistance(route.distance, route.distanceUnit)}, {items.length} checkpoints
        </p>
      </header>
      <RouteTimeline
        checkpoints={items}
        origin={trip?.origin ?? 'Start'}
        destination={trip?.destination ?? 'End'}
        timeZone={timeZone}
      />
      <footer className="flex flex-wrap gap-x-6 gap-y-2">
        <Link to={`/trips/${tripId}`} className={LINK}>
          See this trip on the map
        </Link>
        <Link to={`/analytics?trip=${tripId}`} className={LINK}>
          Why this route was recommended
        </Link>
      </footer>
    </article>
  )
}
