import { riskAppearance } from '../../config/riskLevels'
import { formatShortTime } from '../../utils/dateUtils'
import { formatNumber } from '../../utils/formatters'
import RiskBadge from '../common/RiskBadge'

export default function CheckpointList({ checkpoints, selectedId, riskLayer, timeZone, onSelect }) {
  return (
    <ol className="flex flex-col">
      {checkpoints.map((item) => (
        <li key={item.checkpointId} className="border-b border-line last:border-0">
          <button
            type="button"
            aria-pressed={item.checkpointId === selectedId}
            onClick={() => onSelect(item.checkpointId)}
            className={`grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-2 px-2 py-2.5 text-left ${
              item.checkpointId === selectedId ? 'bg-accent/20' : 'hover:bg-accent/10'
            }`}
          >
            <span className="text-muted tabular-nums">{item.sequenceNumber}</span>
            <span>
              {formatNumber(item.distanceFromStart, 'mi')}
              <span className="block text-sm text-muted">
                {item.estimatedArrival
                  ? formatShortTime(item.estimatedArrival, timeZone)
                  : 'Unknown arrival'}
              </span>
            </span>
            <RiskBadge appearance={riskAppearance(item.risk, riskLayer)} />
          </button>
        </li>
      ))}
    </ol>
  )
}
