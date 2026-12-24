import { MenuOutlined } from '@ant-design/icons'
import { Button, Drawer } from 'antd'
import { Outlet } from 'react-router'
import { navigation } from '../../config/navigation'
import { LOGOS } from '../../config/themes'
import { useTripUIStore } from '../../store/useTripUIStore'
import Brand from './Brand'
import { useTheme } from '../../hooks/ui/useTheme'
import NavList from './NavList'
import ThemeToggle from './ThemeToggle'

/** Phone: top bar with a menu drawer. Tablet: icon rail. Desktop: full sidebar. */
export default function AppLayout() {
  const { name, toggleTheme } = useTheme()
  const open = useTripUIStore((state) => state.mobileMenuOpen)
  const setOpen = useTripUIStore((state) => state.setMobileMenuOpen)

  return (
    <div className="flex h-dvh flex-col md:flex-row">
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-3 md:hidden">
        <Brand logo={LOGOS[name]} />
        <Button
          type="text"
          icon={<MenuOutlined />}
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        />
      </header>

      <aside className="hidden shrink-0 flex-col gap-8 border-r border-line bg-surface p-4 md:flex md:w-18 lg:w-60">
        <Brand logo={LOGOS[name]} compact />
        <nav aria-label="Main">
          <NavList items={navigation} compact />
        </nav>
        <div className="mt-auto">
          <ThemeToggle themeName={name} onToggle={toggleTheme} compact />
        </div>
      </aside>

      <Drawer title="Menu" placement="right" size={280} open={open} onClose={() => setOpen(false)}>
        <nav aria-label="Main">
          <NavList items={navigation} onNavigate={() => setOpen(false)} />
        </nav>
        <div className="mt-4 border-t border-line pt-4">
          <ThemeToggle themeName={name} onToggle={toggleTheme} />
        </div>
      </Drawer>

      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
