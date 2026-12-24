import { Segmented } from 'antd'
import { RISK_TYPES } from '../../config/riskLevels'

export default function RiskLayerPicker({ value, onChange }) {
  return (
    <Segmented
      aria-label="Risk shown on the checkpoints"
      value={value}
      onChange={onChange}
      options={RISK_TYPES.map(({ key, label }) => ({ value: key, label }))}
    />
  )
}
