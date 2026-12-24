import { Alert, Button } from 'antd'

export default function ErrorNotice({ title, message, onRetry, retrying = false }) {
  return (
    <Alert
      type="error"
      showIcon
      title={title}
      description={
        <div className="flex flex-col items-start gap-3">
          <p>{message}</p>
          {onRetry && (
            <Button onClick={() => onRetry()} loading={retrying}>
              Try again
            </Button>
          )}
        </div>
      }
    />
  )
}
