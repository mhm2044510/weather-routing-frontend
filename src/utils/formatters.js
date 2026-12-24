const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function formatNumber(value, unit = '') {
  if (value === null || value === undefined) return 'No value'
  return unit ? `${number.format(value)} ${unit}` : number.format(value)
}

export const formatDistance = (value, unit) => `${whole.format(value)} ${unit}`

export const formatPercent = (value) => `${number.format(value)}%`

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return hours ? `${whole.format(hours)} h ${rest} min` : `${rest} min`
}
