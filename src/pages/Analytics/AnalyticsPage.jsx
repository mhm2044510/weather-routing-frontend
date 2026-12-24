import TripPickerLayout from '../../components/analytics/TripPickerLayout'
import { useTripPicker } from '../../hooks/ui/useTripPicker'
import TripDecision from './TripDecision'

export default function AnalyticsPage() {
  const picker = useTripPicker()
  const { tripId, trip, timeZone } = picker
  return (
    <TripPickerLayout
      title="Analytics"
      description="Choose a trip to see why its route was recommended."
      picker={picker}
    >
      {tripId && <TripDecision key={tripId} tripId={tripId} trip={trip} timeZone={timeZone} />}
    </TripPickerLayout>
  )
}
