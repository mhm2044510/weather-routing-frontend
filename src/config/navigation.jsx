import {
  BarChartOutlined,
  ClockCircleOutlined,
  CloudOutlined,
  HistoryOutlined,
  NodeIndexOutlined,
} from '@ant-design/icons'

export const navigation = [
  { path: '/plan', label: 'Plan trip', icon: <NodeIndexOutlined /> },
  { path: '/history', label: 'Trip history', icon: <HistoryOutlined /> },
  { path: '/analytics', label: 'Analytics', icon: <BarChartOutlined /> },
  { path: '/timeline', label: 'Timeline', icon: <ClockCircleOutlined /> },
  { path: '/weather', label: 'Weather Heatmap', icon: <CloudOutlined /> },
]
