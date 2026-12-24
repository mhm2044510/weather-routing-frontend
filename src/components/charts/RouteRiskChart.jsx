import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { axisStyle, tooltipStyle } from '../../config/chartStyle'
import { NO_FORECAST, RISK_LEVELS } from '../../config/riskLevels'
import { formatPercent } from '../../utils/formatters'
import RiskBadge from '../common/RiskBadge'

const LEVELS = [...RISK_LEVELS, NO_FORECAST]

export default function RouteRiskChart({ routes }) {
  const rows = routes.map(({ routeNumber, riskSummary }) => ({
    name: `Route ${routeNumber}`,
    ...riskSummary,
  }))
  const used = LEVELS.filter(({ summaryKey }) => rows.some((row) => row[summaryKey] > 0))
  return (
    <figure>
      <figcaption className="font-semibold">Final risk by share of distance</figcaption>
      <ResponsiveContainer width="100%" height={routes.length * 38 + 34}>
        <BarChart data={rows} layout="vertical" margin={{ left: 0, right: 12, top: 8 }}>
          <XAxis type="number" domain={[0, 100]} ticks={[0, 50, 100]} unit="%" {...axisStyle} />
          <YAxis type="category" dataKey="name" width={62} {...axisStyle} />
          <Tooltip
            cursor={{ fill: 'var(--app-raised)' }}
            formatter={formatPercent}
            {...tooltipStyle}
          />
          {used.map(({ summaryKey, label, color }) => (
            <Bar
              key={summaryKey}
              dataKey={summaryKey}
              name={label}
              stackId="risk"
              fill={color}
              stroke="var(--app-canvas)"
              barSize={18}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {used.map((level) => (
          <li key={level.label}>
            <RiskBadge appearance={level} />
          </li>
        ))}
      </ul>
    </figure>
  )
}
