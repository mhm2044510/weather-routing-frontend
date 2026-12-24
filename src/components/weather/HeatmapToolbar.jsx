import { StarFilled } from '@ant-design/icons'
import { Segmented } from 'antd'
import { WEATHER_FIELDS } from '../../config/weatherFields'

export default function HeatmapToolbar({
  routes,
  routeId,
  onRouteChange,
  fieldKey,
  onFieldChange,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
      <Segmented
        aria-label="Route"
        value={routeId}
        onChange={onRouteChange}
        options={routes.map((route) => ({
          value: route.routeId,
          label: (
            <span title={route.isRecommended ? 'Recommended' : undefined}>
              Route {route.routeNumber}
              {route.isRecommended && (
                <StarFilled className="ml-1.5 text-accentSoft!" aria-label="recommended" />
              )}
            </span>
          ),
        }))}
      />
      <Segmented
        aria-label="Weather shown on the map"
        value={fieldKey}
        onChange={onFieldChange}
        options={WEATHER_FIELDS.map(({ key, label }) => ({ value: key, label }))}
      />
    </div>
  )
}
