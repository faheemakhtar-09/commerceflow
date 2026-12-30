import { alpha, darken, type Theme } from '@mui/material/styles'

/** The large colored panel, in the same style as on the login page. */
export const panelStyles = (theme: Theme) => {
  const { main } = theme.palette.primary
  return {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: { xs: '24px', md: '36px' },
    // Dark in every theme, so the white text is always readable.
    color: '#ffffff',
    background: `
      radial-gradient(circle at 100% 100%, ${main}, transparent 65%),
      radial-gradient(circle at 0% 60%, ${alpha(main, 0.55)}, transparent 50%),
      ${darken(main, 0.72)}`,
  } as const
}

/** A white button for on the panel. */
export const panelButtonStyles = {
  minHeight: 52,
  px: 4,
  borderRadius: 99,
  color: '#1d1d1f',
  bgcolor: '#ffffff',
  '&:hover': { bgcolor: '#f0f0f0' },
} as const

export const cardStyles = {
  p: { xs: 2.5, sm: 4 },
  borderRadius: '24px',
  bgcolor: 'background.paper',
  boxShadow: '0 16px 48px rgb(0 0 0 / 0.08)',
} as const
