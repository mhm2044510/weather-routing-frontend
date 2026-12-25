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

function Weather({ forecast, timeZone }) {
  return (
    <dl>
      <Row label="Forecast for">{formatDateTime(forecast.forecastTime, timeZone)}</Row>
      <Row label="Wind">{formatNumber(forecast.windSpeed, 'mph')}</Row>
      <Row label="Rain">{formatNumber(forecast.rainAmount, 'in/hr')}</Row>
      <Row label="Snow">{formatNumber(forecast.snowAmount, 'in/hr')}</Row>
    </dl>
  )
}

/** hourly is the forecast of a selected hour, shown above the one of the arrival. */
export default function CheckpointDetails({ checkpoint, total, hourly, timeZone, onClose }) {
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
      {hourly && (
        <Block title={`Weather at hour ${hourly.hour}`}>
          <Weather forecast={hourly} timeZone={timeZone} />
        </Block>
      )}
      <Block title={hourly ? 'Weather when the truck arrives' : 'Weather forecast'}>
        {weather ? (
          <Weather forecast={weather} timeZone={timeZone} />
        ) : (
          <p className="text-muted">There is no forecast for this arrival time.</p>
        )}
      </Block>
      <Block title={hourly ? 'Risk when the truck arrives' : 'Risk'}>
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
