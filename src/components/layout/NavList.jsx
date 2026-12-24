import { NavLink } from 'react-router'

/** compact: icons only between the md and lg breakpoints. */
export default function NavList({ items, compact = false, onNavigate }) {
  const text = compact ? 'md:sr-only lg:not-sr-only' : ''
  return (
    <ul className="flex flex-col gap-1">
      {items.map(({ path, label, icon }) => (
        <li key={path}>
          <NavLink
            to={path}
            title={label}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-3 rounded-lg px-3 ${
                compact ? 'md:justify-center lg:justify-start' : ''
              } ${
                isActive
                  ? 'bg-accent/20 font-semibold text-ink'
                  : 'text-muted hover:bg-accent/10 hover:text-ink'
              }`
            }
          >
            <span className="text-lg leading-none" aria-hidden="true">
              {icon}
            </span>
            <span className={text}>{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}
