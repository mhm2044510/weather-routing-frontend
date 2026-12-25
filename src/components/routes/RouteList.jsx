import RouteAvailability from './RouteAvailability'
import RouteCard from './RouteCard'

export default function RouteList({
  routesData,
  selectedRouteId,
  hiddenRouteIds,
  onSelect,
  onToggle,
}) {
  const { routes } = routesData
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {routes.map((route) => (
          <RouteCard
            key={route.routeId}
            route={route}
            selected={route.routeId === selectedRouteId}
            hidden={hiddenRouteIds.includes(route.routeId)}
            onSelect={() => onSelect(route.routeId)}
            onToggle={() => onToggle(route.routeId)}
          />
        ))}
      </ul>
      <RouteAvailability routesData={routesData} />
      <p className="text-sm text-muted">
        Percentages are the share of the route&apos;s distance at each risk level.
      </p>
    </div>
  )
}
