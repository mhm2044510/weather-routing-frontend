import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { formatDistance, formatDuration } from '../../utils/formatters'
import RouteSwatch from '../common/RouteSwatch'
import { describeExclusion } from '../../utils/routeNotes'
import MissingForecastWarning from './MissingForecastWarning'
import RiskShareBar from './RiskShareBar'

export default function RouteCard({ route, selected, hidden, onSelect, onToggle }) {
  const name = `Route ${route.routeNumber}`
  return (
    <li
      className={`relative rounded-lg border p-4 ${
        selected ? 'border-accent bg-accent/10' : 'border-line bg-surface hover:border-muted'
      }`}
    >
      <div className="flex min-h-8 items-center gap-3 pr-10">
        <RouteSwatch number={route.routeNumber} outlined={route.isRecommended} />
        {/* The button covers the whole card. */}
        <button
          type="button"
          aria-pressed={selected}
          onClick={onSelect}
          className="cursor-pointer text-lg font-semibold after:absolute after:inset-0 after:rounded-lg"
        >
          {name}
        </button>
        {route.isRecommended && (
          <span className="rounded bg-ink px-2 py-0.5 text-sm font-semibold text-canvas">
            Recommended
          </span>
        )}
      </div>
      <Button
        className="absolute! top-3 right-3 z-10"
        type="text"
        icon={hidden ? <EyeInvisibleOutlined /> : <EyeOutlined />}
        aria-label={hidden ? `Show ${name} on the map` : `Hide ${name} on the map`}
        title={hidden ? 'Show on the map' : 'Hide on the map'}
        onClick={onToggle}
      />
      <p className="pb-3 text-muted">
        <span className="text-ink">{formatDuration(route.estimatedTravelTimeMinutes)}</span> with
        breaks, {formatDistance(route.distance, route.distanceUnit)}
      </p>
      <RiskShareBar summary={route.riskSummary} />
      {route.exclusionReason ? (
        <p className="pt-3 text-sm text-muted">Cannot be recommended. {describeExclusion(route)}</p>
      ) : (
        <div className="pt-3 empty:hidden">
          <MissingForecastWarning route={route} />
        </div>
      )}
    </li>
  )
}
