import { useSearchParams } from 'react-router'
import { useTripUIStore } from '../../store/useTripUIStore'
import { useTrip } from '../queries/useTrip'
import { useTripOptions } from '../queries/useTripOptions'

/** The trip chosen on pages that show one saved trip at a time. */
export function useTripPicker() {
  // In the address, so that a refresh or a shared link keeps the trip.
  const [params, setParams] = useSearchParams()
  const value = params.get('trip') ?? ''
  const tripId = /^\d+$/.test(value) ? value : null

  return {
    tripId,
    trip: useTrip(tripId).data,
    options: useTripOptions(),
    selectTrip: (id) => setParams({ trip: id }),
    timeZone: useTripUIStore((state) => state.displayTimeZone),
    setTimeZone: useTripUIStore((state) => state.setDisplayTimeZone),
  }
}
