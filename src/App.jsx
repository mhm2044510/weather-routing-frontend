import { StyleProvider } from '@ant-design/cssinjs'
import { QueryClientProvider } from '@tanstack/react-query'
import { App as AntdApp, ConfigProvider } from 'antd'
import { useMemo } from 'react'
import { RouterProvider } from 'react-router'
import { createAntdTheme } from './config/antdTheme'
import { queryClient } from './config/queryClient'
import ThemeProvider from './context/ThemeProvider'
import { useTheme } from './hooks/ui/useTheme'
import { router } from './router'

function ThemedApp() {
  const { name, palette } = useTheme()
  const antdTheme = useMemo(() => createAntdTheme(name, palette), [name, palette])

  return (
    // layer: Ant Design styles go in a CSS layer, so Tailwind classes can override them.
    <StyleProvider layer>
      <ConfigProvider theme={antdTheme}>
        <AntdApp>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
          </QueryClientProvider>
        </AntdApp>
      </ConfigProvider>
    </StyleProvider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  )
}
