import { describeAvailability } from '../../utils/routeNotes'

/** Why there are fewer routes than possible. Nothing when there are not. */
export default function RouteAvailability({ routesData }) {
  const availability = describeAvailability(routesData)
  if (!availability) return null
  return (
    <section className="rounded-lg border border-line bg-raised p-4 text-sm">
      <h3 className="text-base font-semibold">{availability.title}</h3>
      <p>{availability.text}</p>
      {availability.reasons.length > 0 && (
        <ul className="list-disc pt-1 pl-5">
          {availability.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
