import { toUtcIso } from './dateUtils'

/** Build the body of POST /api/trips/plan/ from the form values. */
export function toTripPayload(values) {
  const { origin, destination, drivingRules } = values
  return {
    origin: { city: origin.city, stateCode: origin.stateCode },
    destination: { city: destination.city, stateCode: destination.stateCode },
    departureDateTime: toUtcIso(values.departureDate, values.departureTime, values.timeZone),
    loadWeight: values.loadWeight,
    drivingSpeed: values.drivingSpeed,
    checkpointIntervalMiles: values.checkpointIntervalMiles,
    drivingRules: { ...drivingRules },
  }
}

/** Turn the backend's nested field errors into Ant Design form errors. */
export function toFormErrors(fields, path = []) {
  return Object.entries(fields ?? {}).flatMap(([key, value]) => {
    const name = [...path, key === 'departureDateTime' ? 'departureTime' : key]
    if (Array.isArray(value)) return [{ name, errors: value.map(String) }]
    return typeof value === 'object' && value ? toFormErrors(value, name) : []
  })
}
