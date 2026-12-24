export default function Brand({ logo, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <img src={logo} alt="" className="size-10 shrink-0" />
      <span className={`leading-tight font-semibold ${compact ? 'md:hidden lg:inline' : ''}`}>
        Weather-Aware
        <br />
        Truck Routing
      </span>
    </div>
  )
}
