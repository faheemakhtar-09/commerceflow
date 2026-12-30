import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface SectionProps {
  title: MessageKey
  /** Shown at the end of the title row. */
  aside?: ReactNode
  /** Puts the section on a panel in a light main color. */
  highlight?: boolean
  children: ReactNode
}

export const Section = ({ title, aside, highlight, children }: SectionProps) => {
  const { t } = useLanguage()

  return (
    <Box
      component="section"
      sx={[
        { mt: { xs: 5, md: 7 } },
        !!highlight &&
          (({ palette }) => ({
            p: { xs: 2, md: 3.5 },
            borderRadius: '14px',
            bgcolor: alpha(palette.primary.main, 0.08),
          })),
      ]}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Typography variant="h2" sx={{ fontWeight: 600, letterSpacing: '-0.01em' }}>
          {t(title)}
        </Typography>
        {aside}
      </Box>
      {children}
    </Box>
  )
}
