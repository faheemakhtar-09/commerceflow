import Box from '@mui/material/Box'
import { Link } from 'react-router'
import { useSiteTheme } from '../theme/use-site-theme'

interface LogoProps {
  color?: string
  /** For narrow places, such as the admin sidebar. */
  small?: boolean
}

export const Logo = ({ color = 'primary.main', small }: LogoProps) => {
  const { logoUrl } = useSiteTheme()

  return (
    <Box
      component={Link}
      to="/"
      sx={{
        color,
        fontSize: small
          ? '1.4rem'
          : { xs: '1.1rem', sm: '1.5rem', md: '1.75rem' },
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1,
        textDecoration: 'none',
      }}
    >
      {logoUrl ? (
        <Box
          component="img"
          src={logoUrl}
          alt="CommerceFlow"
          sx={{ display: 'block', height: 40, maxWidth: 180, objectFit: 'contain' }}
        />
      ) : (
        'CommerceFlow'
      )}
    </Box>
  )
}
