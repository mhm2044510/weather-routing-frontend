import { CloseOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { RISK_TYPES, riskAppearance } from '../../config/riskLevels'
import { formatDateTime } from '../../utils/dateUtils'
import { formatNumber } from '../../utils/formatters'
import RiskBadge from '../common/RiskBadge'

function Row({ label, children }) {
  return (
    <div className="flex justify-between gap-4 py-1">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  )
}

function Block({ title, children }) {
  return (
    <section className="border-t border-line pt-3">
      <h3 className="font-semibold">{title}</h3>
      {children}
    </section>
  )
}

export default function CheckpointDetails({ checkpoint, total, timeZone, onClose }) {
  const { weatherForecast: weather, risk } = checkpoint
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          Checkpoint {checkpoint.sequenceNumber} of {total}
        </h2>
        <Button
          type="text"
          icon={<CloseOutlined />}
          aria-label="Close checkpoint"
          onClick={onClose}
        />
      </div>
      <dl>
        <Row label="Arrival">{formatDateTime(checkpoint.estimatedArrival, timeZone)}</Row>
        <Row label="From start">{formatNumber(checkpoint.distanceFromStart, 'mi')}</Row>
        <Row label="Position">
          {checkpoint.latitude.toFixed(4)}, {checkpoint.longitude.toFixed(4)}
        </Row>
      </dl>
      <Block title="Weather forecast">
        {weather ? (
          <dl>
            <Row label="Forecast for">{formatDateTime(weather.forecastTime, timeZone)}</Row>
            <Row label="Wind">{formatNumber(weather.windSpeed, 'mph')}</Row>
            <Row label="Rain">{formatNumber(weather.rainAmount, 'in/hr')}</Row>
            <Row label="Snow">{formatNumber(weather.snowAmount, 'in/hr')}</Row>
          </dl>
        ) : (
          <p className="text-muted">There is no forecast for this arrival time.</p>
        )}
      </Block>
      <Block title="Risk">
        {risk ? (
          <dl>
            {RISK_TYPES.map(({ key, label }) => (
              <Row key={key} label={label}>
                <RiskBadge appearance={riskAppearance(risk, key)} />
              </Row>
            ))}
          </dl>
        ) : (
          <p className="text-muted">Not rated, because the forecast is missing or incomplete.</p>
        )}
      </Block>
    </article>
  )
}
