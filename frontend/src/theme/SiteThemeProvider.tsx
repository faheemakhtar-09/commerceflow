import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { useMemo, type ReactNode } from 'react'
import { createSiteTheme } from './create-site-theme'
import { useSiteTheme } from './use-site-theme'

export const SiteThemeProvider = ({ children }: { children: ReactNode }) => {
  const siteTheme = useSiteTheme()
  const theme = useMemo(() => createSiteTheme(siteTheme), [siteTheme])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
