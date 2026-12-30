import { MutationCache, QueryClient } from '@tanstack/react-query'
import type { MessageKey } from '../i18n/messages'
import { closeToasts, showError, showSuccess } from '../toast/show-toast'

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
      /** Shown in a toast when the action has worked. */
      success?: MessageKey
    }
  }
}

export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
  // Every failed action shows its error, so pages do not have to.
  mutationCache: new MutationCache({
    onError: showError,
    onSuccess: (_data, _variables, _context, { meta }) => {
      closeToasts() // an error from an earlier try is out of date now
      if (meta?.success) showSuccess(meta.success)
    },
  }),
})
