import { useLocation } from 'react-router'

/** The page to open after login: the one the visitor came from, or home. */
export const useReturnPath = (): string => {
  const state: unknown = useLocation().state
  return typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'string'
    ? state.from
    : '/'
}
