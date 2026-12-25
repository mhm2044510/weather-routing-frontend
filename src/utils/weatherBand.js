// The coloured band of the heatmap. A forecast exists only at the checkpoints. The
// values in between are estimates: a straight line between the two nearest ones.

const LARGEST_NUMBER_OF_PIECES = 1500
const RADIANS = Math.PI / 180

function distance([lon1, lat1], [lon2, lat2]) {
  const a =
    Math.sin(((lat2 - lat1) * RADIANS) / 2) ** 2 +
    Math.cos(lat1 * RADIANS) *
      Math.cos(lat2 * RADIANS) *
      Math.sin(((lon2 - lon1) * RADIANS) / 2) ** 2
  return 2 * Math.asin(Math.sqrt(a))
}

/**
 * Estimated value at a share (0 to 1) of the way between two checkpoints.
 * Without both values nothing is estimated: each half keeps the value, or the
 * missing value, of its nearest checkpoint.
 */
export function estimateBetween(start, end, share) {
  if (start !== null && end !== null) return start + (end - start) * share
  return share < 0.5 ? start : end
}

/** Cut a line at ascending shares of its length, from 0 to 1. */
export function cutLine(coordinates, shares) {
  const lengths = [0]
  for (let i = 1; i < coordinates.length; i += 1) {
    lengths.push(lengths[i - 1] + distance(coordinates[i - 1], coordinates[i]))
  }
  const total = lengths.at(-1)
  let index = 0
  const pointAt = (length) => {
    while (index < lengths.length - 2 && lengths[index + 1] <= length) index += 1
    const span = lengths[index + 1] - lengths[index]
    const share = span ? Math.min((length - lengths[index]) / span, 1) : 0
    const [from, to] = [coordinates[index], coordinates[index + 1]]
    return [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share]
  }

  const pieces = []
  let start = pointAt(shares[0] * total)
  for (const share of shares.slice(1)) {
    const first = index + 1
    const end = pointAt(share * total)
    pieces.push([start, ...coordinates.slice(first, index + 1), end])
    start = end
  }
  return pieces
}

/**
 * Short pieces of the route with their estimated value.
 * values: one per checkpoint, null where the forecast is missing.
 */
export function buildBand(coordinates, checkpoints, values) {
  const total = checkpoints.at(-1)?.distanceFromStart
  if (!total || checkpoints.length < 2 || coordinates.length < 2) return []

  // An even number, so that a piece ends halfway between two checkpoints.
  const most = Math.floor(LARGEST_NUMBER_OF_PIECES / (checkpoints.length - 1) / 2) * 2
  const steps = Math.min(Math.max(most, 2), 12)
  const shares = [0]
  const estimates = []
  for (let i = 1; i < checkpoints.length; i += 1) {
    const from = checkpoints[i - 1].distanceFromStart
    const span = checkpoints[i].distanceFromStart - from
    if (span <= 0) continue
    for (let step = 1; step <= steps; step += 1) {
      shares.push((from + (span * step) / steps) / total)
      estimates.push(estimateBetween(values[i - 1], values[i], (step - 0.5) / steps))
    }
  }
  return cutLine(coordinates, shares).map((line, i) => ({ line, value: estimates[i] }))
}
