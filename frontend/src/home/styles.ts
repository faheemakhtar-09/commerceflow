/** The background of the product pictures. The same in every theme. */
export const PICTURE_COLOR = '#f4f5f7'

/** For text on the light picture colors, so it is also readable in dark themes. */
export const onPicture = { text: '#1d1f28', muted: '#5b5f66' }

export const roundCorners = { borderRadius: '14px', overflow: 'hidden' } as const

/**
 * Hides the light gray background of a product picture, so the color behind it
 * shows. The parent needs a background and `isolation: 'isolate'`.
 */
export const cutOut = {
  filter: 'brightness(1.05)',
  mixBlendMode: 'multiply',
} as const

/** Makes the picture slightly larger while pointing at the link or card. */
export const zoomOnHover = {
  '& img': { transition: 'transform 300ms ease' },
  '&:hover img': { transform: 'scale(1.05)' },
  '@media (prefers-reduced-motion: reduce)': {
    '& img': { transition: 'none' },
    '&:hover img': { transform: 'none' },
  },
} as const
