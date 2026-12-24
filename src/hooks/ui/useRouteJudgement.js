import { useMemo } from 'react'
import { explainRecommendation, judgeRoute } from '../../utils/judgement'

/** Why the backend recommended its route. null until the checkpoints are loaded. */
export function useRouteJudgement(routes, checkpointsData) {
  return useMemo(() => {
    if (!checkpointsData) return null
    const judgements = routes.map((route) =>
      judgeRoute(
        route,
        checkpointsData.routes.find((item) => item.routeId === route.routeId)?.checkpoints ?? [],
      ),
    )
    return { judgements, ...explainRecommendation(judgements) }
  }, [routes, checkpointsData])
}
