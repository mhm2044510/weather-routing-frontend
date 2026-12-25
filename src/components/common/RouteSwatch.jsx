import { routeColor } from '../../config/palette'
import { useTheme } from '../../hooks/ui/useTheme'

/** The colour of a route on the map. The recommended route has an outline there too. */
export default function RouteSwatch({ number, outlined }) {
  const { palette } = useTheme()
  return (
    <span
      className={`h-3 w-5 shrink-0 rounded-full ${outlined ? 'border-2 border-ink' : ''}`}
      style={{ background: routeColor(palette, number) }}
      aria-hidden="true"
    />
  )
}
