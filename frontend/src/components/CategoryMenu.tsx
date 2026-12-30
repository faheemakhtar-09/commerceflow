import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { NavLink } from 'react-router'
import { useMenuCategories } from '../catalog/use-categories'
import { SALE } from '../config/menu'
import { useLanguage } from '../i18n/language-context'

export const CategoryMenu = () => {
  const { t } = useLanguage()
  const { categories } = useMenuCategories()

  return (
    <Box
      component="nav"
      aria-label={t('categories')}
      sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}
    >
      <Container
        maxWidth="xl"
        sx={{
          display: 'flex',
          gap: { xs: 3, md: 4 },
          overflowX: 'auto', // small screens scroll the menu sideways
          scrollbarWidth: 'none',
          '& a': {
            flexShrink: 0,
            py: 1.25,
            color: 'inherit',
            fontSize: '1.05rem',
            fontWeight: 500,
            textDecoration: 'none',
            boxShadow: 'inset 0 -3px transparent',
          },
          '& a:hover, & a.active': { boxShadow: 'inset 0 -3px currentColor' },
          '& a:focus-visible': {
            outline: '2px solid currentColor',
            outlineOffset: -4,
          },
        }}
      >
        {categories.map(({ id, label, path }) => (
          <NavLink key={id} to={path}>
            {label}
          </NavLink>
        ))}
        <NavLink to={SALE.path} style={{ fontWeight: 700 }}>
          {t(SALE.label)}
        </NavLink>
      </Container>
    </Box>
  )
}
