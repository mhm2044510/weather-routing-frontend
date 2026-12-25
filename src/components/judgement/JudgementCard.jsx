import { Button } from 'antd'
import { decisionTitle, describeDecision } from './judgementText'

export default function JudgementCard({ judgement, onOpen }) {
  return (
    <section className="flex flex-col items-start gap-3 rounded-lg border border-line bg-raised p-4">
      <div>
        <h2 className="text-lg font-semibold">{decisionTitle(judgement)}</h2>
        <p>{describeDecision(judgement)}</p>
      </div>
      <Button onClick={onOpen}>Compare and choose</Button>
    </section>
  )
}
