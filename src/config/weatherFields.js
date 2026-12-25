// The weather values that the backend returns for a checkpoint. It returns no
// temperature and no weather condition. Each ramp goes from 0 to the highest
// value of the trip, away from the background of its theme.
export const WEATHER_FIELDS = [
  {
    key: 'windSpeed',
    label: 'Wind',
    unit: 'mph',
    ramp: { dark: ['#1f4f4a', '#5ff0b8'], light: ['#a9dcc7', '#07583b'] },
  },
  {
    key: 'rainAmount',
    label: 'Rain',
    unit: 'in/hr',
    ramp: { dark: ['#28497d', '#8cc4ff'], light: ['#b4d2f8', '#0f4390'] },
  },
  {
    key: 'snowAmount',
    label: 'Snow',
    unit: 'in/hr',
    ramp: { dark: ['#5a4a26', '#ffcb5c'], light: ['#f0d59b', '#7c4f00'] },
  },
]

export const NO_VALUE_COLOR = '#75859f'
// Used until the backend's own lastHour is loaded.
export const TIMELINE_HOURS = 48
