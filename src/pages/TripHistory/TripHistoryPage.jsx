import { Link, useSearchParams } from 'react-router'
import ErrorNotice from '../../components/common/ErrorNotice'
import TimeZoneSelect from '../../components/common/TimeZoneSelect'
import TripTable from '../../components/history/TripTable'
import { useTrips } from '../../hooks/queries/useTrips'
import { useTripUIStore } from '../../store/useTripUIStore'

const PAGE_SIZE = 20

export default function TripHistoryPage() {
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1)
  const { data, error, isFetching, refetch } = useTrips({ page, pageSize: PAGE_SIZE })
  const timeZone = useTripUIStore((state) => state.displayTimeZone)
  const setTimeZone = useTripUIStore((state) => state.setDisplayTimeZone)

  return (
    <div className="flex flex-col gap-5 p-5 md:p-8">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-semibold">Trip history</h1>
        <label className="flex items-center gap-2 text-muted">
          Show times in
          <TimeZoneSelect className="w-32" value={timeZone} onChange={setTimeZone} />
        </label>
      </header>
      {error ? (
        <ErrorNotice
          title="The trips could not be loaded"
          message={error.message}
          onRetry={refetch}
          retrying={isFetching}
        />
      ) : data?.totalCount === 0 ? (
        <p>
          No trips yet.{' '}
          <Link to="/plan" className="text-accentSoft underline underline-offset-4">
            Plan the first one
          </Link>
        </p>
      ) : (
        <TripTable
          trips={data?.trips}
          total={data?.totalCount ?? 0}
          page={page}
          pageSize={PAGE_SIZE}
          loading={isFetching}
          timeZone={timeZone}
          onPageChange={(next) => setParams({ page: next })}
        />
      )}
    </div>
  )
}
