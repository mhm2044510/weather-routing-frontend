import { Button } from 'antd'
import { useRouteError } from 'react-router'

/** Shown when a page crashes or its code cannot be loaded. */
export default function ErrorScreen() {
  const error = useRouteError()
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold">This page stopped working</h1>
      <p className="text-muted">{error?.message ?? 'An unexpected error occurred.'}</p>
      <Button type="primary" className="self-start" onClick={() => window.location.reload()}>
        Reload the page
      </Button>
    </div>
  )
}
