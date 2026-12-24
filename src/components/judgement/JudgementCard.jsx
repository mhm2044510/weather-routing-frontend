import { Button } from 'antd'
import { describeDecision } from './judgementText'

export default function JudgementCard({ judgement, timeZone, onOpen }) {
  const { winner } = judgement
  return (
    <section className="flex flex-col items-start gap-3 rounded-lg border border-line bg-raised p-4">
      <div>
        <h2 className="text-lg font-semibold">
          {winner ? `Why Route ${winner.route.routeNumber}` : 'Why no route'}
        </h2>
        <p>{describeDecision(judgement, timeZone)}</p>
      </div>
      <Button onClick={onOpen}>Compare and choose</Button>
    </section>
  )
}
