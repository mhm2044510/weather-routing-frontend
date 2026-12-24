import { MoonOutlined, SunOutlined } from '@ant-design/icons'

/** compact: icon only between the md and lg breakpoints, like the menu. */
export default function ThemeToggle({ themeName, onToggle, compact = false }) {
  const label = themeName === 'dark' ? 'Light theme' : 'Dark theme'
  return (
    <button
      type="button"
      title={label}
      onClick={onToggle}
      className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-muted hover:bg-accent/10 hover:text-ink ${
        compact ? 'md:justify-center lg:justify-start' : ''
      }`}
    >
      <span className="text-lg leading-none" aria-hidden="true">
        {themeName === 'dark' ? <SunOutlined /> : <MoonOutlined />}
      </span>
      <span className={compact ? 'md:sr-only lg:not-sr-only' : ''}>{label}</span>
    </button>
  )
}
