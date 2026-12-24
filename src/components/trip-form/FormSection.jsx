import { useId } from 'react'

export default function FormSection({ title, note, children }) {
  const id = useId()
  return (
    <section role="group" aria-labelledby={id} className="border-t border-line pt-5">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      {note && <p className="pt-1 text-muted">{note}</p>}
      <div className="grid gap-x-4 pt-4 sm:grid-cols-2">{children}</div>
    </section>
  )
}
