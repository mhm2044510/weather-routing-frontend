import { Modal } from 'antd'
import { useState } from 'react'
import JudgementCard from './JudgementCard'
import JudgementTable from './JudgementTable'
import { describeDecision } from './judgementText'

/** Short reason in the panel, with the full comparison in a dialog. */
export default function RouteJudgement({ judgement, selectedRouteId, timeZone, onChoose }) {
  const [open, setOpen] = useState(false)
  const choose = (routeId) => {
    onChoose(routeId)
    setOpen(false)
  }
  return (
    <>
      <JudgementCard judgement={judgement} timeZone={timeZone} onOpen={() => setOpen(true)} />
      <Modal
        title="How the route was chosen"
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        width={920}
        centered
      >
        <p className="pb-4">{describeDecision(judgement, timeZone)}</p>
        <JudgementTable
          judgement={judgement}
          selectedRouteId={selectedRouteId}
          timeZone={timeZone}
          onChoose={choose}
        />
      </Modal>
    </>
  )
}
