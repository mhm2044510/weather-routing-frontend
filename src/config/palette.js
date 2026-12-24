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
    routeOther: '#6f86ab', // routes that are not selected
    routeCenter: '#4d6489', // inside of the recommended route when not selected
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
    routeOther: '#6b7f9f',
    routeCenter: '#b4c4dc',
  },
}
