export default function RiskBadge({ appearance }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span
        className="size-3 shrink-0 rounded-sm"
        style={{ background: appearance.color }}
        aria-hidden="true"
      />
      {appearance.label}
    </span>
  )
}
