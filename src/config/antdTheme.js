import { theme } from 'antd'

export function createAntdTheme(name, palette) {
  return {
    algorithm: name === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: palette.accent,
      colorLink: palette.accentSoft,
      colorSuccess: palette.success,
      colorError: palette.danger,
      colorBgBase: palette.canvas,
      colorBgContainer: palette.surface,
      colorBgElevated: name === 'dark' ? palette.raised : palette.surface,
      colorBorder: palette.line,
      colorBorderSecondary: palette.line,
      colorText: palette.ink,
      colorTextPlaceholder: palette.placeholder,
      colorTextSecondary: palette.muted,
      fontFamily: "'Barlow', system-ui, sans-serif",
      fontSize: 15,
      borderRadius: 8,
      controlHeight: 40,
    },
    components: {
      Tabs: {
        itemSelectedColor: palette.accentSoft,
        itemHoverColor: palette.ink,
        inkBarColor: palette.accentSoft,
      },
      Slider: {
        railBg: palette.line,
        railHoverBg: palette.line,
        trackBg: palette.accent,
        trackHoverBg: palette.accent,
        handleColor: palette.accentSoft,
        handleActiveColor: palette.accentSoft,
      },
    },
  }
}
