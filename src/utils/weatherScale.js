const channels = (hex) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))

/** Colour between two hex colours, for a share from 0 to 1. */
export function mixColors([from, to], share) {
  const end = channels(to)
  const mixed = channels(from).map((value, index) =>
    Math.round(value + (end[index] - value) * share),
  )
  return `rgb(${mixed.join(', ')})`
}

/** Largest radius in pixels, at a map zoom, for circles that must not touch. */
export function radiusLimit(milesApart, latitude, zoom) {
  const milesPerPixel = (24_901 * Math.cos((latitude * Math.PI) / 180)) / (512 * 2 ** zoom)
  // Below half the distance, because roads bend between two checkpoints.
  return (0.42 * milesApart) / milesPerPixel
}
