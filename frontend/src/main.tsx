import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { queryClient } from './api/query-client'
import { LanguageProvider } from './i18n/LanguageProvider'
import { router } from './routes/router'
import { SiteThemeProvider } from './theme/SiteThemeProvider'
import { Toasts } from './toast/Toasts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SiteThemeProvider>
          <RouterProvider router={router} />
          <Toasts />
        </SiteThemeProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </StrictMode>,
)
