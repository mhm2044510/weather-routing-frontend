import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { axisStyle, tooltipStyle } from '../../config/chartStyle'
import { formatNumber } from '../../utils/formatters'

/** Forecast values at the checkpoints. Missing values leave a gap in the line. */
export default function WeatherChart({ title, unit, series, checkpoints, selected }) {
  const rows = checkpoints.map(({ distanceFromStart, weatherForecast }) => ({
    distance: distanceFromStart,
    ...weatherForecast,
  }))
  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-semibold">
          {title} ({unit})
        </span>
        {series.length > 1 && (
          <span className="flex gap-3 text-sm">
            {series.map(({ key, label, color }) => (
              <span key={key} className="flex items-center gap-1.5">
                <span className="h-0.5 w-4" style={{ background: color }} aria-hidden="true" />
                {label}
              </span>
            ))}
          </span>
        )}
      </figcaption>
      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={rows} margin={{ left: 0, right: 12, top: 10 }}>
          <CartesianGrid stroke="var(--app-line)" vertical={false} />
          <XAxis
            type="number"
            dataKey="distance"
            domain={[0, 'dataMax']}
            tickFormatter={(value) => Math.round(value)}
            unit=" mi"
            minTickGap={24}
            {...axisStyle}
          />
          <YAxis width={40} domain={[0, 'auto']} {...axisStyle} />
          <Tooltip
            labelFormatter={(value) => `${formatNumber(value)} mi from start`}
            formatter={(value) => formatNumber(value, unit)}
            {...tooltipStyle}
          />
          {selected && <ReferenceLine x={selected.distanceFromStart} stroke="var(--app-ink)" />}
          {series.map(({ key, label, color }) => (
            <Line
              key={key}
              dataKey={key}
              name={label}
              stroke={color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </figure>
  )
}
