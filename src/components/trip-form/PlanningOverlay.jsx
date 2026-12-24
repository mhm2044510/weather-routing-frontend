import { lazy, Suspense } from 'react'
import { useElapsedSeconds } from '../../hooks/ui/useElapsedSeconds'

const TruckScene = lazy(() => import('../three/TruckScene'))

export default function PlanningOverlay() {
  const seconds = useElapsedSeconds()
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 bg-canvas/95 p-6 text-center">
      <div className="h-56 w-full max-w-md">
        <Suspense fallback={null}>
          <TruckScene />
        </Suspense>
      </div>
      <p role="status" className="text-2xl font-semibold">
        Planning your trip
      </p>
      <p className="max-w-md text-muted">
        Finding routes and checking the forecast at every checkpoint. This can take a minute or two.
        Keep this page open.
      </p>
      <p className="tabular-nums">{seconds} s</p>
    </div>
  )
}
