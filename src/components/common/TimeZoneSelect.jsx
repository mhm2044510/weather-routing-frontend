import { Select } from 'antd'
import { TIME_ZONES } from '../../config/timeZones'

/** Works alone and inside an Ant Design Form.Item, which supplies the props. */
export default function TimeZoneSelect(props) {
  return <Select options={TIME_ZONES} placeholder="Choose a time zone" {...props} />
}
