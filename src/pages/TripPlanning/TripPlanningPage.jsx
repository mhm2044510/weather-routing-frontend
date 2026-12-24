import PlanningMap from '../../components/maps/PlanningMap'
import PlanningOverlay from '../../components/trip-form/PlanningOverlay'
import TripForm from '../../components/trip-form/TripForm'
import { useTripForm } from '../../hooks/ui/useTripForm'

export default function TripPlanningPage() {
  const { form, states, places, setPlace, onValuesChange, onFinish, plan } = useTripForm()

  return (
    <div className="lg:flex lg:h-full">
      <section className="px-5 pt-5 md:px-8 md:pt-8 lg:w-130 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-line">
        <h1 className="pb-5 text-3xl font-semibold">Plan a trip</h1>
        <TripForm
          form={form}
          states={states}
          planning={plan.isPending}
          error={plan.error}
          onPlaceChange={setPlace}
          onValuesChange={onValuesChange}
          onFinish={onFinish}
        />
      </section>
      <section aria-label="Map" className="hidden flex-1 lg:block">
        <PlanningMap origin={places.origin} destination={places.destination} />
      </section>
      {plan.isPending && <PlanningOverlay />}
    </div>
  )
}
