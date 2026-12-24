import { Link } from 'react-router'
import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import JudgementTable from '../../components/judgement/JudgementTable'
import { describeDecision } from '../../components/judgement/judgementText'
import { useTripCheckpoints } from '../../hooks/queries/useTripCheckpoints'
import { useTripRoutes } from '../../hooks/queries/useTripRoutes'
import { useRouteJudgement } from '../../hooks/ui/useRouteJudgement'
import { formatDateTime } from '../../utils/dateUtils'
import { formatNumber } from '../../utils/formatters'

const NO_ROUTES = []
const LINK = 'text-accentSoft underline underline-offset-4'

/** Why one saved trip got its recommended route. */
export default function TripDecision({ tripId, trip, timeZone }) {
  const routes = useTripRoutes(tripId)
  const checkpoints = useTripCheckpoints(tripId)
  const judgement = useRouteJudgement(routes.data?.routes ?? NO_ROUTES, checkpoints.data)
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
  if (!routes.data || !judgement) return <LoadingArea label="Loading the comparison" />

  const { winner } = judgement
  return (
    <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-4 md:p-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold">
          {winner
            ? `Why Route ${winner.route.routeNumber} was recommended`
            : 'Why no route was recommended'}
        </h2>
        <p>{describeDecision(judgement, timeZone)}</p>
        {trip && (
          <p className="text-muted">
            Departs {formatDateTime(trip.departureDateTime, timeZone)} with{' '}
            {formatNumber(trip.loadWeight, trip.loadUnit)} at{' '}
            {formatNumber(trip.drivingSpeed, trip.drivingSpeedUnit)}
          </p>
        )}
      </header>
      <JudgementTable judgement={judgement} timeZone={timeZone} />
      <footer className="flex flex-wrap gap-x-6 gap-y-2">
        <Link to={`/trips/${tripId}`} className={LINK}>
          See this trip on the map
        </Link>
        {winner && (
          <Link to={`/timeline?trip=${tripId}`} className={LINK}>
            See its timeline
          </Link>
        )}
      </footer>
    </article>
  )
}
