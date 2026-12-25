import { useMemo } from 'react'
import { explainRecommendation, judgeRoute } from '../../utils/judgement'

/** Why the backend recommended its route. null until both responses are loaded. */
export function useRouteJudgement(routesData, checkpointsData) {
  return useMemo(() => {
    if (!routesData || !checkpointsData) return null
    const judgements = routesData.routes.map((route) =>
      judgeRoute(
        route,
        checkpointsData.routes.find((item) => item.routeId === route.routeId)?.checkpoints ?? [],
      ),
    )
    return {
      judgements,
      maxMissing: routesData.maxMissingForecastPercentage,
      ...explainRecommendation(judgements, routesData.rankingRules),
    }
  }, [routesData, checkpointsData])
}
