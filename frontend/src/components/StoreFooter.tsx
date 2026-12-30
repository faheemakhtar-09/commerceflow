import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useMenuCategories } from '../catalog/use-categories'
import { useLanguage } from '../i18n/language-context'
import { storeWidth } from '../layouts/store-width'
import { SiteLink } from '../menu/SiteLink'
import { useMenus } from '../menu/use-menus'

export const StoreFooter = () => {
  const { t } = useLanguage()
  const { categories } = useMenuCategories()
  const { help, company, legal } = useMenus()

  const columns = [
    {
      title: 'shop',
      links: categories.map(({ id, label, path }) => ({ id, label, url: path })),
    },
    { title: 'HELP', links: help },
    { title: 'COMPANY', links: company },
    { title: 'LEGAL', links: legal },
  ] as const

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'secondary.main',
        color: 'secondary.contrastText',
        py: { xs: 4, md: 6 },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          ...storeWidth,
          display: 'grid',
          gap: 4,
          gridTemplateColumns: { xs: '1fr', md: '1fr 2fr' },
        }}
      >
        <div>
          <Typography sx={{ fontSize: '1.25rem', fontWeight: 700 }}>
            CommerceFlow
          </Typography>
          <Typography sx={{ maxWidth: '18em', mt: 1 }}>{t('footerText')}</Typography>
        </div>
        <Box
          component="nav"
          aria-label={t('footerMenu')}
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
            '& ul': { m: 0, p: 0, listStyle: 'none' },
            '& a': {
              display: 'inline-block',
              py: 0.5,
              color: 'inherit',
              textDecoration: 'none',
              overflowWrap: 'anywhere',
            },
            '& a:hover': { textDecoration: 'underline' },
            '& a:focus-visible': { outline: '2px solid currentColor' },
          }}
        >
          {columns.map(
            ({ title, links }) =>
              links.length > 0 && (
                <div key={title}>
                  <Typography component="h2" sx={{ mb: 1, fontWeight: 700 }}>
                    {t(title)}
                  </Typography>
                  <ul>
                    {links.map(({ id, label, url }) => (
                      <li key={id}>
                        <SiteLink url={url}>{label}</SiteLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
          )}
        </Box>
        <Typography sx={{ fontSize: '0.875rem' }}>{t('pricesIncludeGst')}</Typography>
      </Container>
    </Box>
  )
}
