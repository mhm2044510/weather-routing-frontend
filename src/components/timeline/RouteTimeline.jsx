import { formatDay } from '../../utils/dateUtils'
import { groupByDay } from '../../utils/timeline'
import TimelineStop from './TimelineStop'

/** Checkpoints in driving order, under a heading for each day. */
export default function RouteTimeline({ checkpoints, origin, destination, timeZone }) {
  if (!checkpoints.length) return <p>This route was saved without checkpoints.</p>

  const last = checkpoints.length - 1
  const nameOf = (index) => (index === 0 ? origin : index === last ? destination : null)

  return (
    <div className="flex flex-col gap-6">
      {groupByDay(checkpoints, timeZone).map(({ day, stops }) => (
        <section key={day ?? 'unknown'}>
          <h3 className="pb-3 text-lg font-semibold">
            {day ? formatDay(stops[0].checkpoint.estimatedArrival, timeZone) : 'Unknown arrival'}
          </h3>
          <ol>
            {stops.map(({ checkpoint, index }) => (
              <TimelineStop
                key={checkpoint.checkpointId}
                checkpoint={checkpoint}
                previous={checkpoints[index - 1]}
                place={nameOf(index)}
                isLast={index === last}
                timeZone={timeZone}
              />
            ))}
          </ol>
        </section>
      ))}
      <p className="text-sm text-muted">
        The time since the previous checkpoint includes any break or rest taken on the way.
      </p>
    </div>
  )
}
