import FormSection from './FormSection'
import StateCitySelect from './StateCitySelect'

const differentFromOrigin = ({ getFieldValue }) => ({
  validator(_, city) {
    const origin = getFieldValue('origin')
    const same =
      city &&
      city === origin?.city &&
      getFieldValue(['destination', 'stateCode']) === origin?.stateCode
    return same
      ? Promise.reject(new Error('The destination must be different from the origin.'))
      : Promise.resolve()
  },
})

export default function RouteSection({ states, onPlaceChange }) {
  return (
    <FormSection title="Origin and destination">
      <StateCitySelect
        field="origin"
        label="Origin"
        states={states}
        onCityChange={(city) => onPlaceChange('origin', city)}
      />
      <StateCitySelect
        field="destination"
        label="Destination"
        states={states}
        onCityChange={(city) => onPlaceChange('destination', city)}
        cityDependencies={[
          ['origin', 'city'],
          ['origin', 'stateCode'],
        ]}
        cityRules={[differentFromOrigin]}
      />
    </FormSection>
  )
}
