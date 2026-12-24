import { Form, Radio } from 'antd'
import { CHECKPOINT_INTERVALS } from '../../config/formDefaults'
import FormSection from './FormSection'

export default function CheckpointSection() {
  return (
    <FormSection
      title="Checkpoints"
      note="Weather and risk are checked at this distance along every route."
    >
      <Form.Item
        className="sm:col-span-2"
        name="checkpointIntervalMiles"
        label="Distance between checkpoints"
        rules={[{ required: true, message: 'Choose a distance.' }]}
      >
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          options={CHECKPOINT_INTERVALS.map((miles) => ({ value: miles, label: `${miles} mi` }))}
        />
      </Form.Item>
    </FormSection>
  )
}
