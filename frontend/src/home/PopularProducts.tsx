import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { useState } from 'react'
import { useLanguage } from '../i18n/language-context'
import { POPULAR, PRODUCT_GROUPS, type ProductGroup } from './dummy-data'
import { ProductGrid } from './ProductGrid'
import { Section } from './Section'

export const PopularProducts = () => {
  const { t } = useLanguage()
  const [chosen, setChosen] = useState<ProductGroup | 'ALL'>('ALL')

  return (
    <Section
      title="popularProducts"
      aside={
        <Box
          role="group"
          aria-label={t('productGroup')}
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}
        >
          {(['ALL', ...PRODUCT_GROUPS] as const).map((group) => {
            const selected = group === chosen
            return (
              <Button
                key={group}
                size="small"
                aria-pressed={selected}
                onClick={() => setChosen(group)}
                sx={{
                  minWidth: 0,
                  minHeight: 38,
                  px: 2,
                  border: 1,
                  borderColor: selected ? 'text.primary' : 'divider',
                  borderRadius: '8px',
                  bgcolor: selected ? 'text.primary' : undefined,
                  color: selected ? 'background.default' : 'text.primary',
                  fontWeight: 500,
                  '&:hover': {
                    borderColor: 'text.primary',
                    bgcolor: selected ? 'text.primary' : undefined,
                  },
                }}
              >
                {t(group)}
              </Button>
            )
          })}
        </Box>
      }
    >
      <ProductGrid
        products={POPULAR.filter(
          ({ group }) => chosen === 'ALL' || group === chosen,
        )}
      />
    </Section>
  )
}
