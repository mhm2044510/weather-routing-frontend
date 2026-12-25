import { Tabs } from 'antd'
import { lazy, Suspense } from 'react'
import CheckpointList from '../../components/checkpoints/CheckpointList'
import ErrorNotice from '../../components/common/ErrorNotice'
import LoadingArea from '../../components/common/LoadingArea'
import RouteJudgement from '../../components/judgement/RouteJudgement'
import RouteList from '../../components/routes/RouteList'
import { useRouteJudgement } from '../../hooks/ui/useRouteJudgement'

const RiskCharts = lazy(() => import('../../components/charts/RiskCharts'))

export default function ResultsPanel({ results, ui }) {
  const {
    routesQuery,
    routes,
    route,
    checkpoints,
    checkpoint,
    checkpointsQuery,
    chooseCheckpoint,
  } = results

  const judgement = useRouteJudgement(routesQuery.data, checkpointsQuery.data)

  const checkpointState = checkpointsQuery.isPending ? (
    <LoadingArea label="Loading checkpoints" />
  ) : checkpointsQuery.error ? (
    <ErrorNotice
      title="The checkpoints could not be loaded"
      message={`${checkpointsQuery.error.message} The trip is saved, and the routes are still shown.`}
      onRetry={checkpointsQuery.refetch}
      retrying={checkpointsQuery.isFetching}
    />
  ) : null

  return (
    <Tabs
      items={[
        {
          key: 'routes',
          label: 'Routes',
          children: (
            <div className="flex flex-col gap-3">
              {checkpointsQuery.error && checkpointState}
              {judgement && (
                <RouteJudgement
                  judgement={judgement}
                  selectedRouteId={route.routeId}
                  timeZone={ui.displayTimeZone}
                  onChoose={ui.selectRoute}
                />
              )}
              <RouteList
                routesData={routesQuery.data}
                selectedRouteId={route.routeId}
                hiddenRouteIds={ui.hiddenRouteIds}
                onSelect={ui.selectRoute}
                onToggle={ui.toggleRoute}
              />
            </div>
          ),
        },
        {
          key: 'charts',
          label: 'Weather and risk',
          children: (
            <Suspense fallback={<LoadingArea label="Loading charts" />}>
              <RiskCharts
                routes={routes}
                checkpoints={checkpoints}
                checkpoint={checkpoint}
                onSelectCheckpoint={chooseCheckpoint}
              />
              {checkpointState && <div className="pt-4">{checkpointState}</div>}
            </Suspense>
          ),
        },
        {
          key: 'checkpoints',
          label: 'Checkpoints',
          children: checkpointState ?? (
            <CheckpointList
              checkpoints={checkpoints}
              selectedId={checkpoint?.checkpointId}
              riskLayer={ui.riskLayer}
              timeZone={ui.displayTimeZone}
              onSelect={chooseCheckpoint}
            />
          ),
        },
      ]}
    />
  )
}
