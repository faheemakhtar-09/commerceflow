import type { SiteTheme } from '../api/themes'

// Used until the active theme has loaded, and when the API is down.
// Keep in step with the "Default" theme in the Theme Service.
export const DEFAULT_THEME: SiteTheme = {
  mode: 'light',
  primaryColor: '#d63c25',
  secondaryColor: '#222326',
  backgroundColor: '#ffffff',
  textColor: '#222326',
  fontFamily: 'Poppins, Arial, sans-serif',
  borderRadius: 4,
  logoUrl: null,
}

// The Theme API stores only the main colors. These are the exact supporting
// shades for the default theme; for other themes they are calculated.
export const DEFAULT_SHADES = {
  primaryDark: '#c23520',
  primaryLight: '#ffd9d2',
  mutedText: '#5b5f66',
  border: '#dcdee2',
  section: '#f2f3f5',
  panel: '#ff624c',
}
