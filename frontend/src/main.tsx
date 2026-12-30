import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { LanguageProvider } from './i18n/LanguageProvider'
import { router } from './routes/router'
import { SiteThemeProvider } from './theme/SiteThemeProvider'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <SiteThemeProvider>
          <RouterProvider router={router} />
        </SiteThemeProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </StrictMode>,
)
