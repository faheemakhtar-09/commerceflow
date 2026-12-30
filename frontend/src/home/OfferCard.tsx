import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { onPicture, roundCorners, zoomOnHover } from './styles'

interface OfferCardProps {
  title: string
  text: string
  /** Shown as a link. Without it, the card is still a link. */
  linkText?: string
  to: string
  image: string
  color: string
}

/** A colored card with an offer. The whole card is a link. */
export const OfferCard = ({
  title,
  text,
  linkText,
  to,
  image,
  color,
}: OfferCardProps) => (
  <Box
    component={Link}
    to={to}
    sx={{
      ...roundCorners,
      ...zoomOnHover,
      position: 'relative',
      display: 'block',
      minHeight: linkText ? { xs: 180, md: 230 } : { xs: 170, md: 190 },
      p: linkText ? { xs: 2.5, md: 4.5 } : { xs: 2.5, lg: 3 },
      bgcolor: color,
      color: onPicture.text,
      textDecoration: 'none',
      '&:focus-visible': { outline: '3px solid', outlineOffset: 2 },
      '&:hover h2': { textDecoration: 'underline' },
    }}
  >
    <Box
      component="img"
      src={image}
      alt=""
      sx={{
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: '46%',
        height: '100%',
        objectFit: 'contain',
        objectPosition: 'right bottom',
        transformOrigin: 'right bottom',
      }}
    />
    <Box sx={{ position: 'relative', maxWidth: '54%' }}>
      <Typography
        variant="h2"
        sx={{
          fontSize: linkText ? { xs: '1.25rem', md: '1.6rem' } : '1.25rem',
          fontWeight: 600,
          lineHeight: 1.3,
        }}
      >
        {title}
      </Typography>
      <Typography sx={{ mt: 1, color: onPicture.muted, fontSize: '0.95rem' }}>
        {text}
      </Typography>
      {linkText && (
        <Typography
          component="span"
          sx={{
            display: 'inline-block',
            mt: 2,
            borderBottom: 1,
            fontSize: '0.95rem',
            fontWeight: 600,
          }}
        >
          {linkText}
        </Typography>
      )}
    </Box>
  </Box>
)
