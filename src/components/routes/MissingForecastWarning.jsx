import { Alert } from 'antd'
import { formatMissing } from '../../utils/routeNotes'

/** Shown for a route that can be recommended although some weather is unknown. */
export default function MissingForecastWarning({ route }) {
  if (!(route.riskMiles.withoutForecast > 0)) return null
  return (
    <Alert
      type="warning"
      showIcon
      title={`Weather data is missing for ${formatMissing(route)} of this route`}
      description="The real risk there is unknown. The ranking treats these miles as severe, to be safe."
    />
  )
}
