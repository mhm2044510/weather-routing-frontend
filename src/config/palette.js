// The only place where interface colours are defined. Every theme has the same names.
// CSS and charts read them as variables (--app-ink); the map, the 3D scene and
// Ant Design need the real values, which useTheme() provides.
export const palettes = {
  dark: {
    canvas: '#0a1424', // page background
    surface: '#111f35', // cards and sidebar
    raised: '#1a2b47', // hover and floating elements
    line: '#24385a', // borders
    ink: '#e9eff8', // main text
    muted: '#9fb1ca', // secondary text
    placeholder: '#8194b0',
    accent: '#2f7bff', // buttons and selection
    accentSoft: '#8ab6ff', // links and accent text
    success: '#3ecf8e',
    danger: '#ff7a7a',
    // Routes 1 to 3. Away from the risk colours, which mark the checkpoints.
    routes: ['#3d86ff', '#2fd0e0', '#f58bd8'],
  },
  light: {
    canvas: '#f1f5fb',
    surface: '#ffffff',
    raised: '#e4ecf8',
    line: '#c9d5e6',
    ink: '#12203a',
    muted: '#4c5f7d',
    placeholder: '#67789a',
    accent: '#1f66e5',
    accentSoft: '#1a55c2',
    success: '#157f56',
    danger: '#c2303f',
    routes: ['#1f66e5', '#0a8391', '#bf2f97'],
  },
}

export const routeColor = ({ routes }, routeNumber) => routes[(routeNumber - 1) % routes.length]
