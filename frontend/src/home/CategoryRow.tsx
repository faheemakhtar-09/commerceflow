import Box from '@mui/material/Box'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { CATEGORIES } from './dummy-data'
import { cutOut, roundCorners, zoomOnHover } from './styles'

export const CategoryRow = () => {
  const { language } = useLanguage()

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(4, minmax(0, 1fr))', md: 'repeat(8, 1fr)' },
        gap: { xs: 1.25, sm: 2 },
      }}
    >
      {CATEGORIES.map(({ slug, name, image, color }) => (
        <Box
          component={Link}
          key={slug}
          to={`/category/${slug}`}
          sx={{
            ...zoomOnHover,
            color: 'text.primary',
            fontSize: { xs: '0.8125rem', sm: '0.95rem' },
            fontWeight: 500,
            textAlign: 'center',
            textDecoration: 'none',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          <Box
            sx={{
              ...roundCorners,
              isolation: 'isolate',
              mb: 1,
              bgcolor: color,
              '& img': { ...cutOut, display: 'block', width: '100%', height: 'auto' },
            }}
          >
            <img src={image} alt="" />
          </Box>
          {name[language]}
        </Box>
      ))}
    </Box>
  )
}
