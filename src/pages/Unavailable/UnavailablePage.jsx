import { Link } from 'react-router'

export default function UnavailablePage({ title, reason }) {
  return (
    <div className="flex max-w-xl flex-col gap-4 p-5 md:p-8">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p>Not available yet.</p>
      <p className="text-muted">{reason}</p>
      <Link to="/plan" className="text-accentSoft underline underline-offset-4">
        Plan a trip
      </Link>
    </div>
  )
}
