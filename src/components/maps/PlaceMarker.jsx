import { Marker } from '@vis.gl/react-maplibre'

/** Labelled end point of a trip. */
export default function PlaceMarker({ longitude, latitude, letter, name }) {
  return (
    <Marker longitude={longitude} latitude={latitude} anchor="bottom">
      <div className="pointer-events-none flex flex-col items-center">
        <span className="flex items-center gap-2 rounded-lg border border-line bg-raised px-2 py-1 font-semibold text-ink">
          <span className="flex size-5 items-center justify-center rounded-full bg-ink text-xs text-canvas">
            {letter}
          </span>
          {name}
        </span>
        <span className="h-2 w-0.5 bg-ink" />
      </div>
    </Marker>
  )
}
