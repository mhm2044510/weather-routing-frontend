import { RISK_TYPES, riskAppearance } from '../../config/riskLevels'

/** Every risk type (rows) at every checkpoint (columns), in driving order. */
export default function RiskGrid({ checkpoints, selectedId, onSelect }) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="font-semibold">Risk along the route</figcaption>
      <div className="flex flex-col gap-1">
        {RISK_TYPES.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-2">
            <span className="w-10 text-sm text-muted">{label}</span>
            <div className="flex h-5 flex-1 gap-px">
              {checkpoints.map((item) => {
                const { label: level, color } = riskAppearance(item.risk, key)
                return (
                  <span
                    key={item.checkpointId}
                    title={`Checkpoint ${item.sequenceNumber}, ${label.toLowerCase()}: ${level}`}
                    onClick={() => onSelect(item.checkpointId)}
                    className={`min-w-0 flex-1 cursor-pointer rounded-xs ${
                      item.checkpointId === selectedId ? 'outline-2 outline-ink' : ''
                    }`}
                    style={{ background: color }}
                  />
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between pl-12 text-sm text-muted">
        <span>Start</span>
        <span>End</span>
      </div>
      <p className="text-sm text-muted">
        Grey means no forecast, or no load rule for that wind and weight. The Checkpoints tab lists
        the same values as text.
      </p>
    </figure>
  )
}
