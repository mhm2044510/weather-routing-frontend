import { useCallback, useLayoutEffect, useMemo, useState } from 'react'
import { palettes } from '../config/palette'
import { applyTheme, readStoredTheme, storeTheme } from '../config/themes'
import { ThemeContext } from './ThemeContext'

export default function ThemeProvider({ children }) {
  const [name, setName] = useState(readStoredTheme)

  // Before painting, so that the page never flashes in the other theme.
  useLayoutEffect(() => {
    applyTheme(name)
    storeTheme(name)
  }, [name])

  const toggleTheme = useCallback(
    () => setName((current) => (current === 'dark' ? 'light' : 'dark')),
    [],
  )
  const value = useMemo(() => ({ name, palette: palettes[name], toggleTheme }), [name, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
