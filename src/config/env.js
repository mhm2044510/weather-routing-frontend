function required(name) {
  const value = import.meta.env[name]
  if (!value) {
    throw new Error(`${name} is missing. Copy .env.example to .env and restart Vite.`)
  }
  return value
}

export const API_BASE_URL = required('VITE_API_BASE_URL')
// One background map per theme. The light one is optional in .env.
export const MAP_STYLE_URLS = {
  dark: required('VITE_MAP_STYLE_URL'),
  light:
    import.meta.env.VITE_MAP_STYLE_LIGHT_URL || 'https://tiles.openfreemap.org/styles/positron',
}
