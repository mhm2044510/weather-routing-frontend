import { Form, InputNumber } from 'antd'

/** Required number with its unit. The limits are those of the backend. */
export default function NumberField({
  name,
  label,
  unit,
  min = 0.01,
  max,
  precision = 2,
  ...item
}) {
  const { rules = [], ...rest } = item
  return (
    <Form.Item
      name={name}
      label={label}
      rules={[
        { required: true, message: `Enter a value for ${label.toLowerCase()}.` },
        {
          type: 'number',
          min,
          max,
          message: min === 0 ? 'Enter 0 or more.' : `Enter a number from ${min} to ${max}.`,
        },
        ...rules,
      ]}
      {...rest}
    >
      <InputNumber
        className="w-full!"
        suffix={unit}
        controls={false}
        inputMode="decimal"
        // Drops extra decimals while typing instead of failing on submit.
        parser={(text) => {
          const value = Number.parseFloat(text.replace(/[^\d.-]/g, ''))
          return Number.isNaN(value) ? null : Number(value.toFixed(precision))
        }}
      />
    </Form.Item>
  )
}
