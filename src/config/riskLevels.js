// How the backend's risk codes look. The backend decides the levels; nothing here
// classifies weather. summaryKey is the field in a route's riskSummary.
export const RISK_LEVELS = [
  { code: 'LOW', label: 'Low', color: '#1f9e78', summaryKey: 'lowPercentage' },
  { code: 'MODERATE', label: 'Moderate', color: '#e0b93a', summaryKey: 'moderatePercentage' },
  { code: 'HIGH', label: 'High', color: '#e07a2f', summaryKey: 'highPercentage' },
  { code: 'SEVERE', label: 'Severe', color: '#d63a5e', summaryKey: 'severePercentage' },
  { code: 'NO_TRAVEL', label: 'No travel', color: '#9a5cf5', summaryKey: 'noTravelPercentage' },
]

export const NO_FORECAST = {
  code: null,
  label: 'No forecast',
  color: '#75859f',
  summaryKey: 'percentageWithoutForecast',
}

export const RISK_TYPES = [
  { key: 'finalRisk', label: 'Final' },
  { key: 'windRisk', label: 'Wind' },
  { key: 'rainRisk', label: 'Rain' },
  { key: 'snowRisk', label: 'Snow' },
  { key: 'loadRisk', label: 'Load' },
]

/** Appearance of one risk value of a checkpoint. */
export function riskAppearance(risk, type = 'finalRisk') {
  if (!risk) return NO_FORECAST
  const code = risk[type]
  if (!code) return { code: null, label: 'No rule applies', color: NO_FORECAST.color }
  return (
    RISK_LEVELS.find((level) => level.code === code) ?? {
      code,
      label: code,
      color: NO_FORECAST.color,
    }
  )
}

export const EXCLUSION_REASONS = {
  NO_TRAVEL: 'Part of this route has no-travel conditions.',
  FORECAST_UNAVAILABLE: 'Part of this route has no complete forecast.',
}
