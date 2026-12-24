import { Link } from 'react-router'
import ErrorNotice from '../common/ErrorNotice'
import TimeZoneSelect from '../common/TimeZoneSelect'
import TripSelect from './TripSelect'

/** Page with a trip dropdown on top. children show the chosen trip. */
export default function TripPickerLayout({ title, description, picker, wide = false, children }) {
  const { tripId, trip, options, selectTrip, timeZone, setTimeZone } = picker
  const trips = options.data ?? []

  return (
    <div className={`flex flex-col gap-5 p-5 md:p-8 ${wide ? '' : 'max-w-6xl'}`}>
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="text-muted">{description}</p>
        </div>
        <label className="flex items-center gap-2 text-muted">
          Show times in
          <TimeZoneSelect className="w-32" value={timeZone} onChange={setTimeZone} />
        </label>
      </header>

      {options.error && (
        <ErrorNotice
          title="The trips could not be loaded"
          message={options.error.message}
          onRetry={options.refetch}
          retrying={options.isFetching}
        />
      )}
      {options.isSuccess && !trips.length ? (
        <p>
          No trips yet.{' '}
          <Link to="/plan" className="text-accentSoft underline underline-offset-4">
            Plan the first one
          </Link>
        </p>
      ) : (
        <div className="max-w-xl">
          <label htmlFor="picked-trip" className="block pb-2 font-semibold">
            Trip
          </label>
          <TripSelect
            id="picked-trip"
            trips={trips}
            current={trip}
            value={tripId ? Number(tripId) : undefined}
            timeZone={timeZone}
            loading={options.isFetching}
            hasMore={options.hasNextPage}
            onLoadMore={() => options.fetchNextPage()}
            onChange={selectTrip}
          />
        </div>
      )}
      {children}
    </div>
  )
}
