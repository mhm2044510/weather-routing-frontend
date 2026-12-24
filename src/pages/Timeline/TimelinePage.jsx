import TripPickerLayout from '../../components/analytics/TripPickerLayout'
import { useTripPicker } from '../../hooks/ui/useTripPicker'
import RecommendedTimeline from './RecommendedTimeline'

export default function TimelinePage() {
  const picker = useTripPicker()
  const { tripId, trip, timeZone } = picker
  return (
    <TripPickerLayout
      title="Timeline"
      description="Choose a trip to follow its recommended route from start to end."
      picker={picker}
    >
      {tripId && (
        <RecommendedTimeline key={tripId} tripId={tripId} trip={trip} timeZone={timeZone} />
      )}
    </TripPickerLayout>
  )
}
