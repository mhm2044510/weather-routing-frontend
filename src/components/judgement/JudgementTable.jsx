import { Button } from 'antd'
import { Fragment } from 'react'
import { EXCLUSION_REASONS, riskAppearance } from '../../config/riskLevels'
import { formatDateTime } from '../../utils/dateUtils'
import { formatDistance, formatDuration, formatNumber, formatPercent } from '../../utils/formatters'
import RiskBadge from '../common/RiskBadge'

const worstBadge = ({ worstCode }) =>
  worstCode ? <RiskBadge appearance={riskAppearance({ finalRisk: worstCode })} /> : 'Not rated'

// In the order in which the Engine applies them.
const RULES = [
  {
    key: 'eligible',
    title: '1. Can it be recommended?',
    note: 'No checkpoint may have no-travel conditions or an incomplete forecast.',
    cell: ({ route }) =>
      route.exclusionReason
        ? `No. ${EXCLUSION_REASONS[route.exclusionReason] ?? route.exclusionReason}`
        : 'Yes',
  },
  {
    key: 'risk',
    title: '2. Lowest worst risk',
    note: 'The most severe final risk anywhere on the route.',
    cell: worstBadge,
  },
  {
    key: 'share',
    title: '3. Least distance at that risk',
    note: 'Used when the worst risk is the same.',
    cell: ({ worstShare }) => (worstShare === null ? 'Not rated' : formatPercent(worstShare)),
  },
  {
    key: 'arrival',
    title: '4. Earliest arrival',
    note: 'Used when the risk is the same too.',
    cell: ({ arrival }, timeZone) => formatDateTime(arrival, timeZone),
  },
]

const DETAILS = [
  {
    key: 'cause',
    title: 'Cause of the worst risk',
    cell: ({ causes }) => causes.join(', ') || 'Not rated',
  },
  {
    key: 'where',
    title: 'Where it starts',
    cell: ({ firstWorst, worstCount }) =>
      firstWorst
        ? `Checkpoint ${firstWorst.sequenceNumber}, ${formatNumber(firstWorst.distanceFromStart, 'mi')} from start. ${
            worstCount === 1 ? 'Only there.' : `${worstCount} checkpoints in total.`
          }`
        : 'Not rated',
  },
  {
    key: 'time',
    title: 'Travel time with breaks',
    cell: ({ route }) => formatDuration(route.estimatedTravelTimeMinutes),
  },
  {
    key: 'distance',
    title: 'Distance',
    cell: ({ route }) => formatDistance(route.distance, route.distanceUnit),
  },
]

/** Without onChoose the table is only for reading. */
export default function JudgementTable({ judgement, selectedRouteId, timeZone, onChoose }) {
  const { judgements, winner } = judgement
  // When one route was left, the first rule decided.
  const decidedBy = judgement.decidedBy === 'only' ? 'eligible' : judgement.decidedBy
  const tint = (item) => (item === winner ? 'bg-accent/10' : '')

  const heading = ({ key, title, note }) => (
    <>
      {title}
      {note && <span className="block text-sm font-normal text-muted">{note}</span>}
      {key === decidedBy && (
        <span className="mt-1 inline-block rounded bg-ink px-2 py-0.5 text-sm text-canvas">
          This rule decided
        </span>
      )}
    </>
  )

  // On phones the heading gets a line of its own, so that all routes fit.
  const row = (rule) => (
    <Fragment key={rule.key}>
      <tr className="border-t border-line sm:hidden">
        <th colSpan={judgements.length} className="pt-3 text-left font-semibold">
          {heading(rule)}
        </th>
      </tr>
      <tr className="align-top sm:border-t sm:border-line">
        <th scope="row" className="hidden w-60 py-3 pr-4 text-left font-semibold sm:table-cell">
          {heading(rule)}
        </th>
        {judgements.map((item) => (
          <td key={item.route.routeId} className={`px-2 py-3 sm:min-w-36 sm:px-3 ${tint(item)}`}>
            {rule.cell(item, timeZone)}
          </td>
        ))}
      </tr>
    </Fragment>
  )

  return (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Route comparison">
      <table className="w-full table-fixed border-collapse text-sm sm:table-auto sm:text-base">
        <thead>
          <tr className="align-bottom">
            <td className="hidden sm:table-cell" />
            {judgements.map((item) => (
              <th
                key={item.route.routeId}
                scope="col"
                className={`rounded-t-lg px-2 py-3 text-left sm:px-3 ${tint(item)}`}
              >
                <span className="block text-lg font-semibold">Route {item.route.routeNumber}</span>
                {item === winner && <span className="font-normal text-muted">Recommended</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RULES.map(row)}
          <tr className="border-t border-line">
            <td colSpan={judgements.length} className="pt-6 pb-2 font-semibold">
              {onChoose ? 'More to help you choose' : 'More details'}
            </td>
          </tr>
          {DETAILS.map(row)}
          {onChoose && (
            <tr className="border-t border-line">
              <td className="hidden sm:table-cell" />
              {judgements.map((item) => {
                const chosen = item.route.routeId === selectedRouteId
                // Looking at an excluded route is fine, but it is not a suggestion.
                const action = item.route.exclusionReason ? 'View' : 'Choose'
                return (
                  <td
                    key={item.route.routeId}
                    className={`rounded-b-lg px-2 py-3 sm:px-3 ${tint(item)}`}
                  >
                    <Button
                      type={chosen || action === 'View' ? 'default' : 'primary'}
                      disabled={chosen}
                      aria-label={`${action} Route ${item.route.routeNumber}`}
                      onClick={() => onChoose(item.route.routeId)}
                    >
                      {chosen ? 'On the map' : action}
                    </Button>
                  </td>
                )
              })}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
