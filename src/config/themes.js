import { palettes } from './palette'

// The same truck at night and by day.
// BASE_URL is / locally and /weather-routing-frontend/ on GitHub Pages.
export const LOGOS = {
  dark: `${import.meta.env.BASE_URL}favicon.svg`,
  light: `${import.meta.env.BASE_URL}favicon-light.svg`,
}

export const DEFAULT_THEME = 'dark'
const STORAGE_KEY = 'truck-routing-theme'

/** The theme chosen earlier in this browser. */
export function readStoredTheme() {
  try {
    const name = localStorage.getItem(STORAGE_KEY)
    return Object.hasOwn(palettes, name ?? '') ? name : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME // storage can be blocked
  }
}

export function storeTheme(name) {
  try {
    localStorage.setItem(STORAGE_KEY, name)
  } catch {
    // The theme still changes, but only until the page is closed.
  }
}

/** Publish a theme to CSS, as variables such as --app-surface. */
export function applyTheme(name, root = document.documentElement) {
  for (const [key, value] of Object.entries(palettes[name])) {
    root.style.setProperty(`--app-${key}`, value)
  }
  root.style.colorScheme = name
  document.querySelector('link[rel="icon"]')?.setAttribute('href', LOGOS[name])
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palettes[name].canvas)
}
