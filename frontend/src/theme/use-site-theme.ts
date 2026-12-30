import { useQuery } from '@tanstack/react-query'
import { getActiveTheme, type SiteTheme } from '../api/themes'
import { DEFAULT_THEME } from './default-theme'

const STORAGE_KEY = 'site-theme'

const readSavedTheme = (): SiteTheme => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return { ...DEFAULT_THEME, ...saved }
  } catch {
    return DEFAULT_THEME
  }
}

const loadTheme = async (): Promise<SiteTheme> => {
  const theme = await getActiveTheme()
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme))
  } catch {
    // Storage can be full or blocked. The theme still works without it.
  }
  return theme
}

const savedTheme = readSavedTheme()

// Starts with the theme from the last visit, so the colors do not jump.
export const useSiteTheme = (): SiteTheme =>
  useQuery({ queryKey: ['themes', 'active'], queryFn: loadTheme }).data ??
  savedTheme
