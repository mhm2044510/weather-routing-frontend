import { Button } from 'antd'
import { Fragment } from 'react'
import { riskAppearance } from '../../config/riskLevels'
import { formatDateTime } from '../../utils/dateUtils'
import { formatDistance, formatDuration, formatNumber, formatPercent } from '../../utils/formatters'
import { describeExclusion, formatMissing } from '../../utils/routeNotes'
import RiskBadge from '../common/RiskBadge'

const worstBadge = ({ worstCode }) =>
  worstCode ? <RiskBadge appearance={riskAppearance({ finalRisk: worstCode })} /> : 'Not rated'

// In the order in which the Engine applies them. label names the same figure for an
// older trip, whose route these rules did not choose.
const RULES = [
  {
    key: 'eligible',
    title: 'Can it be recommended?',
    label: 'Could it be recommended?',
    note: ({ maxMissing }) =>
      `No part may have no-travel conditions, and at most ${formatPercent(maxMissing)} may have missing weather data.`,
    cell: ({ route }) => (route.exclusionReason ? `No. ${describeExclusion(route)}` : 'Yes'),
  },
  {
    key: 'severe',
    title: 'Fewest severe miles',
    label: 'Severe miles',
    note: () => 'Miles with missing weather data are added, because they could be severe.',
    cell: ({ route }) => (
      <>
        {formatDistance(route.riskMiles.severe, 'mi')}
        {route.riskMiles.withoutForecast > 0 && (
          <span className="block text-sm text-muted">
            + {formatNumber(route.riskMiles.withoutForecast, 'mi')} missing data
          </span>
        )}
      </>
    ),
  },
  {
    key: 'high',
    title: 'Fewest high-risk miles',
    label: 'High-risk miles',
    note: () => 'Used when the rule above is equal, like every rule below.',
    cell: ({ route }) => formatDistance(route.riskMiles.high, 'mi'),
  },
  {
    key: 'average',
    title: 'Lowest average risk',
    label: 'Average risk',
    note: () => '0 is all low, 3 is all severe. Miles with missing weather data count as 3.',
    cell: ({ route }) =>
      route.averageRisk === null ? 'Not rated' : formatNumber(route.averageRisk),
  },
  {
    key: 'missing',
    title: 'Least missing weather data',
    label: 'Missing weather data',
    note: () => 'A route with complete weather data comes first.',
    cell: ({ route }) => (route.riskMiles.withoutForecast > 0 ? formatMissing(route) : 'None'),
  },
  {
    key: 'time',
    title: 'Shortest travel time',
    label: 'Travel time',
    note: () => 'Breaks and rests are included.',
    cell: ({ route }) => formatDuration(route.estimatedTravelTimeMinutes),
  },
]

const DETAILS = [
  {
    key: 'worst',
    title: 'Worst risk',
    cell: worstBadge,
  },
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
    key: 'arrival',
    title: 'Arrival',
    cell: ({ arrival }, timeZone) => formatDateTime(arrival, timeZone),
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
  // These rules did not choose the route of an older trip, so they are not named.
  const isPrevious = decidedBy === 'previous'
  const rules = RULES.map(({ key, title, label, note, cell }, index) =>
    isPrevious
      ? { key, title: label, cell }
      : { key, title: `${index + 1}. ${title}`, note: note(judgement), cell },
  )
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
          {isPrevious && (
            <tr className="border-t border-line">
              <td colSpan={judgements.length + 1} className="py-3 text-muted">
                For comparison only. These figures did not decide the recommendation.
              </td>
            </tr>
          )}
          {rules.map(row)}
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
