import { DRIVING_RULE_FIELDS } from '../../config/formDefaults'
import FormSection from './FormSection'
import NumberField from './NumberField'

const notShorterThanDailyRest = ({ getFieldValue }) => ({
  validator(_, value) {
    const rest = getFieldValue(['drivingRules', 'dailyRestDuration'])
    return value && rest && value < rest
      ? Promise.reject(new Error('This cannot be shorter than the daily rest.'))
      : Promise.resolve()
  },
})

const EXTRA = {
  restartDuration: {
    dependencies: [['drivingRules', 'dailyRestDuration']],
    rules: [notShorterThanDailyRest],
  },
}

export default function DrivingRulesSection() {
  return (
    <FormSection
      title="Driving rules"
      note="Breaks and rests are added to the travel time according to these limits."
    >
      {DRIVING_RULE_FIELDS.map(({ name, ...field }) => (
        <NumberField key={name} name={['drivingRules', name]} {...field} {...EXTRA[name]} />
      ))}
    </FormSection>
  )
}
