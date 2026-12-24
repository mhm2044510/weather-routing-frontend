import TripPickerLayout from '../../components/analytics/TripPickerLayout'
import { useTripPicker } from '../../hooks/ui/useTripPicker'
import TripWeather from './TripWeather'

export default function WeatherPage() {
  const picker = useTripPicker()
  return (
    <TripPickerLayout
      title="Weather Heatmap"
      description="Choose a trip to see the weather at its checkpoints."
      picker={picker}
      wide
    >
      {picker.tripId && <TripWeather key={picker.tripId} tripId={picker.tripId} />}
    </TripPickerLayout>
  )
}
