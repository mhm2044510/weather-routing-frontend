import { formatDateTime } from '../../utils/dateUtils'
import { formatNumber } from '../../utils/formatters'
import TimeZoneSelect from '../common/TimeZoneSelect'

/** trip is null while it loads or when it could not be loaded. */
export default function TripHeader({ tripId, trip, timeZone, onTimeZoneChange }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <h1 className="text-2xl font-semibold">
          {trip ? `${trip.origin} to ${trip.destination}` : `Trip ${tripId}`}
        </h1>
        {trip && (
          <p className="text-muted">
            Departs {formatDateTime(trip.departureDateTime, timeZone)} with{' '}
            {formatNumber(trip.loadWeight, trip.loadUnit)} at{' '}
            {formatNumber(trip.drivingSpeed, trip.drivingSpeedUnit)}
          </p>
        )}
      </div>
      <label className="flex items-center gap-2 text-muted">
        Show times in
        <TimeZoneSelect className="w-32" value={timeZone} onChange={onTimeZoneChange} />
      </label>
    </header>
  )
}
