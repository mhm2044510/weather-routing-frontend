import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="flex max-w-xl flex-col gap-4 p-5 md:p-8">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted">Nothing exists at this address.</p>
      <Link to="/plan" className="text-accentSoft underline underline-offset-4">
        Plan a trip
      </Link>
    </div>
  )
}
