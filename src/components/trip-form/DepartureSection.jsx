import { DatePicker, Form, TimePicker } from 'antd'
import dayjs from 'dayjs'
import { isBeyondForecast, isPast, toUtcIso } from '../../utils/dateUtils'
import TimeZoneSelect from '../common/TimeZoneSelect'
import FormSection from './FormSection'

// The first one is displayed. The others can also be typed.
const DATE_FORMATS = ['D MMM YYYY', 'YYYY-MM-DD', 'M/D/YYYY']
const DEPENDS_ON = ['departureDate', 'timeZone']

const check =
  (test, message) =>
  ({ getFieldValue }) => ({
    validator(_, time) {
      const date = getFieldValue('departureDate')
      const zone = getFieldValue('timeZone')
      if (!date || !time || !zone) return Promise.resolve()
      return test(toUtcIso(date, time, zone))
        ? Promise.reject(new Error(message))
        : Promise.resolve()
    },
  })

const validTime = check((iso) => iso === null, 'This time is skipped by daylight saving.')
const notPast = check((iso) => iso && isPast(iso), 'The departure time has already passed.')
const hasForecast = check(
  (iso) => iso && isBeyondForecast(iso),
  'Forecasts reach about 16 days. This trip would have no weather and no recommended route.',
)

export default function DepartureSection() {
  return (
    <FormSection title="Departure">
      <Form.Item
        name="departureDate"
        label="Departure date"
        rules={[{ required: true, message: 'Choose a date.' }]}
      >
        <DatePicker
          className="w-full"
          format={DATE_FORMATS}
          // One day of slack: it can still be yesterday in the chosen time zone.
          disabledDate={(day) => day.isBefore(dayjs().subtract(1, 'day'), 'day')}
        />
      </Form.Item>
      <Form.Item
        name="departureTime"
        label="Departure time"
        dependencies={DEPENDS_ON}
        rules={[
          { required: true, message: 'Choose a time.' },
          validTime,
          notPast,
          (form) => ({ ...hasForecast(form), warningOnly: true }),
        ]}
      >
        <TimePicker className="w-full" format="HH:mm" minuteStep={5} needConfirm={false} />
      </Form.Item>
      <Form.Item
        className="sm:col-span-2"
        name="timeZone"
        label="Time zone of the departure time"
        rules={[{ required: true, message: 'Choose the time zone.' }]}
      >
        <TimeZoneSelect />
      </Form.Item>
    </FormSection>
  )
}
