export const CHECKPOINT_INTERVALS = [10, 25, 50]

// The time zone has no default, so that nobody plans in the wrong one by accident.
export const FORM_DEFAULTS = {
  loadWeight: 18000,
  drivingSpeed: 65,
  checkpointIntervalMiles: 50,
  drivingRules: {
    breakInterval: 8,
    breakDurationMinutes: 30,
    maxDailyDrivingHours: 11,
    dailyRestDuration: 10,
    maxOnDutyHours: 14,
    weeklyDrivingLimit: 70,
    weeklyDrivingPeriodDays: 8,
    restartDuration: 34,
  },
}

// Limits come from the backend's request fields.
export const DRIVING_RULE_FIELDS = [
  { name: 'breakInterval', label: 'Break after driving', unit: 'hours', max: 999999.99 },
  {
    name: 'breakDurationMinutes',
    label: 'Break length',
    unit: 'minutes',
    min: 0,
    max: 2147483647,
    precision: 0,
  },
  { name: 'maxDailyDrivingHours', label: 'Daily driving limit', unit: 'hours', max: 999.99 },
  { name: 'dailyRestDuration', label: 'Daily rest', unit: 'hours', max: 999.99 },
  { name: 'maxOnDutyHours', label: 'On-duty limit', unit: 'hours', max: 999.99 },
  { name: 'weeklyDrivingLimit', label: 'Weekly driving limit', unit: 'hours', max: 999.99 },
  { name: 'weeklyDrivingPeriodDays', label: 'Weekly period', unit: 'days', max: 999.99 },
  { name: 'restartDuration', label: 'Restart rest', unit: 'hours', max: 999.99 },
]
