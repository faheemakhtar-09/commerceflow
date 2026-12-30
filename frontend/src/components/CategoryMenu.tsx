import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { NavLink } from 'react-router'
import { useMenuCategories } from '../catalog/use-categories'
import { useLanguage } from '../i18n/language-context'
import { storeWidth } from '../layouts/store-width'
import { SiteLink } from '../menu/SiteLink'
import { useMenus } from '../menu/use-menus'

/** The categories, then the header links that admins add. */
export const CategoryMenu = () => {
  const { t } = useLanguage()
  const { categories } = useMenuCategories()
  const { header } = useMenus()
  // Shown until an admin adds links to the header.
  const links = header.length
    ? header
    : [{ id: 'deals', label: t('newYearDeals'), url: '/sale' }]

  return (
    <Box
      component="nav"
      aria-label={t('categories')}
      sx={{ borderTop: 1, borderBottom: 1, borderColor: 'divider' }}
    >
      <Container
        maxWidth={false}
        sx={{
          ...storeWidth,
          display: 'flex',
          gap: { xs: 3, md: 4 },
          overflowX: 'auto', // small screens scroll the menu sideways
          scrollbarWidth: 'none',
          '& a': {
            flexShrink: 0,
            py: 1.5,
            color: 'inherit',
            fontSize: '0.95rem',
            fontWeight: 500,
            textDecoration: 'none',
          },
          '& a:hover, & a.active': { boxShadow: 'inset 0 -2px currentColor' },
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
        <Box
          sx={{
            display: 'flex',
            flexShrink: 0,
            gap: 'inherit',
            ml: 'auto',
            color: 'primary.main',
          }}
        >
          {links.map(({ id, label, url }) => (
            <SiteLink key={id} url={url}>
              {label}
            </SiteLink>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
