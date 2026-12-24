import { Form } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useTripUIStore } from '../../store/useTripUIStore'
import { toFormErrors, toTripPayload } from '../../utils/tripPayload'
import { usePlanTrip } from '../mutations/usePlanTrip'
import { useStates } from '../queries/useStates'

/** Behaviour of the planning form: dependent fields, submission and errors. */
export function useTripForm() {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const states = useStates()
  const plan = usePlanTrip()
  const setDisplayTimeZone = useTripUIStore((state) => state.setDisplayTimeZone)
  const [places, setPlaces] = useState({ origin: null, destination: null })

  const setPlace = (field, city) => setPlaces((current) => ({ ...current, [field]: city }))

  const onValuesChange = (changed) => {
    for (const field of ['origin', 'destination']) {
      if (changed[field] && 'stateCode' in changed[field]) {
        form.setFieldValue([field, 'city'], undefined)
        setPlace(field, null)
      }
    }
  }

  const onFinish = (values) => {
    if (plan.isPending) return
    plan.mutate(toTripPayload(values), {
      onSuccess: ({ tripId }) => {
        setDisplayTimeZone(values.timeZone)
        navigate(`/trips/${tripId}`)
      },
      onError: (error) => {
        const errors = toFormErrors(error.fields)
        if (!errors.length) return
        form.setFields(errors)
        form.scrollToField(errors[0].name, { block: 'center' })
      },
    })
  }

  return { form, states, places, setPlace, onValuesChange, onFinish, plan }
}
