import ClockIcon from '@mui/icons-material/AccessTime'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { AskFamily } from '../home/AskFamily'
import { CategoryRow } from '../home/CategoryRow'
import { DEALS, SIDE_OFFERS, WIDE_OFFERS } from '../home/dummy-data'
import { HeroSlides } from '../home/HeroSlides'
import { OfferCard } from '../home/OfferCard'
import { PopularProducts } from '../home/PopularProducts'
import { ProductGrid } from '../home/ProductGrid'
import { Section } from '../home/Section'
import { ServiceStrip } from '../home/ServiceStrip'
import { useLanguage } from '../i18n/language-context'
import { storeWidth } from '../layouts/store-width'

export const HomePage = () => {
  const { t, language } = useLanguage()

  return (
    <Container
      maxWidth={false}
      sx={{ ...storeWidth, pt: { xs: 2, md: 3 }, pb: { xs: 5, md: 8 } }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { lg: '2.05fr 1fr' },
          gap: 2.5,
        }}
      >
        <HeroSlides />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { sm: '1fr 1fr', lg: '1fr' },
            gap: 2.5,
          }}
        >
          {SIDE_OFFERS.map(({ title, text, ...offer }) => (
            <OfferCard
              key={offer.image}
              {...offer}
              title={title[language]}
              text={text[language]}
            />
          ))}
        </Box>
      </Box>
      <ServiceStrip />

      <Section title="shopByCategory">
        <CategoryRow />
      </Section>

      <Section
        title="newYearDeals"
        highlight
        aside={
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 500 }}
          >
            <ClockIcon fontSize="small" color="primary" />
            {t('dealsEnd')}
          </Box>
        }
      >
        <ProductGrid products={DEALS} badge />
      </Section>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { md: '1fr 1fr' },
          gap: 2.5,
          mt: { xs: 5, md: 7 },
        }}
      >
        {WIDE_OFFERS.map(({ title, text, link, ...offer }) => (
          <OfferCard
            key={offer.image}
            {...offer}
            title={title[language]}
            text={text[language]}
            linkText={link[language]}
          />
        ))}
      </Box>

      <PopularProducts />
      <AskFamily />
    </Container>
  )
}
