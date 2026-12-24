import { Spin } from 'antd'

export default function LoadingArea({ label }) {
  return (
    <div role="status" className="flex h-full min-h-40 flex-col items-center justify-center gap-3">
      <Spin />
      <span className="text-muted">{label}</span>
    </div>
  )
}
