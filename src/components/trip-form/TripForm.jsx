import { Button, Form } from 'antd'
import { FORM_DEFAULTS } from '../../config/formDefaults'
import ErrorNotice from '../common/ErrorNotice'
import CheckpointSection from './CheckpointSection'
import DepartureSection from './DepartureSection'
import DrivingRulesSection from './DrivingRulesSection'
import RouteSection from './RouteSection'
import TruckLoadSection from './TruckLoadSection'

// Enter confirms a date or an option. It must not also plan and save a trip,
// so only the button submits.
function ignoreEnter(event) {
  if (event.key === 'Enter' && event.target.tagName === 'INPUT') event.preventDefault()
}

export default function TripForm({
  form,
  states,
  planning,
  error,
  onPlaceChange,
  onValuesChange,
  onFinish,
}) {
  return (
    <Form
      form={form}
      layout="vertical"
      requiredMark={false}
      initialValues={FORM_DEFAULTS}
      disabled={planning}
      onValuesChange={onValuesChange}
      onFinish={onFinish}
      onKeyDown={ignoreEnter}
      scrollToFirstError={{ block: 'center' }}
      className="flex flex-col gap-3"
    >
      {states.error && (
        <ErrorNotice
          title="The states could not be loaded"
          message={states.error.message}
          onRetry={states.refetch}
          retrying={states.isFetching}
        />
      )}
      <RouteSection states={states} onPlaceChange={onPlaceChange} />
      <DepartureSection />
      <TruckLoadSection />
      <CheckpointSection />
      <DrivingRulesSection />

      <div className="sticky bottom-0 z-10 -mx-5 flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 md:-mx-8 md:px-8">
        {error && (
          <ErrorNotice
            title="The trip was not planned"
            message={
              error.code === 'TIMEOUT'
                ? `${error.message} The trip may still have been saved. Check Trip history before you plan it again.`
                : error.code === 'VALIDATION_ERROR'
                  ? 'The backend did not accept some values. They are marked in the form.'
                  : error.message
            }
          />
        )}
        <Button type="primary" htmlType="submit" size="large" block loading={planning}>
          {planning ? 'Planning the trip' : 'Plan trip'}
        </Button>
      </div>
    </Form>
  )
}
