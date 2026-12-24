import { Button } from 'antd'

const DOT = { checking: 'bg-muted', connected: 'bg-success', failed: 'bg-danger' }

export default function BackendStatus({ status, stateCount, error, onRetry }) {
  const text = {
    checking: 'Connecting to the backend',
    connected: `Backend connected, ${stateCount} states loaded`,
    failed: error?.message,
  }[status]

  return (
    <div role="status" className="flex flex-col items-start gap-3">
      <p className="flex gap-3">
        <span
          className={`mt-1.5 size-2.5 shrink-0 rounded-full ${DOT[status]}`}
          aria-hidden="true"
        />
        <span>{text}</span>
      </p>
      {status === 'failed' && (
        <Button size="small" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}
