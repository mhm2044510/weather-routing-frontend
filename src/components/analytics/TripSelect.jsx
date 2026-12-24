import { Button, Select } from 'antd'
import { formatDateTime } from '../../utils/dateUtils'

/** current is the selected trip, which may be older than the loaded ones. */
export default function TripSelect({
  id,
  trips,
  current,
  value,
  timeZone,
  loading,
  hasMore,
  onLoadMore,
  onChange,
}) {
  const listed = current && !trips.some((trip) => trip.tripId === current.tripId)
  const options = (listed ? [current, ...trips] : trips).map((trip) => ({
    value: trip.tripId,
    label: `Trip ${trip.tripId}: ${trip.origin} to ${trip.destination}`,
    details: `Departs ${formatDateTime(trip.departureDateTime, timeZone)}`,
  }))

  return (
    <Select
      id={id}
      className="w-full"
      value={value}
      onChange={onChange}
      loading={loading}
      placeholder="Choose a trip"
      options={options}
      optionRender={({ label, data }) => (
        <div className="py-0.5">
          {label}
          <span className="block text-sm font-normal text-muted">{data.details}</span>
        </div>
      )}
      popupRender={(menu) => (
        <>
          {menu}
          {hasMore && (
            <Button type="text" block loading={loading} onClick={onLoadMore}>
              Show older trips
            </Button>
          )}
        </>
      )}
    />
  )
}
