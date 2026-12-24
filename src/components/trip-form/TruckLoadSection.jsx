import FormSection from './FormSection'
import NumberField from './NumberField'

export default function TruckLoadSection() {
  return (
    <FormSection title="Truck and load">
      <NumberField name="loadWeight" label="Load weight" unit="lb" max={9999999999.99} />
      <NumberField name="drivingSpeed" label="Driving speed" unit="mph" max={999999.99} />
    </FormSection>
  )
}
