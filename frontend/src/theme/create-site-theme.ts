import {
  createTheme,
  darken,
  getContrastRatio,
  lighten,
} from '@mui/material/styles'
import type { SiteTheme } from '../api/themes'
import { DEFAULT_SHADES, DEFAULT_THEME } from './default-theme'

declare module '@mui/material/styles' {
  interface TypeBackground {
    /** Background of page sections and other quiet areas. */
    section: string
    /** Background of the picture side of the login pages. */
    panel: string
    panelText: string
  }
}

const COLOR_KEYS = [
  'mode',
  'primaryColor',
  'backgroundColor',
  'textColor',
] as const

const toRgb = (hex: string) =>
  [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))

/**
 * Mixes some of the text color into the background, which suits light and dark.
 * Not CSS color-mix(), because MUI cannot read it and its tables then crash.
 */
const mixColors = (text: string, background: string, amount: number) => {
  const backgroundRgb = toRgb(background)
  const mixed = toRgb(text).map((value, index) =>
    Math.round(value * amount + backgroundRgb[index] * (1 - amount)),
  )
  return `rgb(${mixed.join(', ')})`
}

const getShades = (site: SiteTheme): typeof DEFAULT_SHADES => {
  const usesDefaultColors = COLOR_KEYS.every(
    (key) => site[key].toLowerCase() === DEFAULT_THEME[key],
  )
  if (usesDefaultColors) return DEFAULT_SHADES

  const mix = (percent: number) =>
    mixColors(site.textColor, site.backgroundColor, percent / 100)
  return {
    primaryDark: darken(site.primaryColor, 0.12),
    primaryLight: lighten(site.primaryColor, 0.8),
    mutedText: mix(75),
    border: mix(18),
    section: mix(6),
    panel: lighten(site.primaryColor, 0.15),
  }
}

export const createSiteTheme = (site: SiteTheme) => {
  const shades = getShades(site)
  // Dark coral reads well on white, but not on a dark background.
  const linkColor =
    site.mode === 'light' ? shades.primaryDark : site.primaryColor

  return createTheme({
    palette: {
      mode: site.mode,
      primary: {
        main: site.primaryColor,
        dark: shades.primaryDark,
        light: shades.primaryLight,
      },
      secondary: { main: site.secondaryColor },
      background: {
        default: site.backgroundColor,
        paper: site.backgroundColor,
        section: shades.section,
        panel: shades.panel,
        // Dark text where it is readable, as in the design.
        panelText:
          getContrastRatio('#222326', shades.panel) >= 4.5 ? '#222326' : '#ffffff',
      },
      text: { primary: site.textColor, secondary: shades.mutedText },
      divider: shades.border,
      contrastThreshold: 4.5, // readable text on every button color
    },
    shape: { borderRadius: site.borderRadius },
    typography: {
      fontFamily: site.fontFamily,
      button: { textTransform: 'none', fontWeight: 600 },
      h1: { fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, lineHeight: 1.2 },
      h2: { fontSize: '1.5rem', fontWeight: 700 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          outlined: { color: linkColor, borderColor: site.primaryColor },
        },
      },
      MuiLink: { styleOverrides: { root: { color: linkColor } } },
    },
  })
}
