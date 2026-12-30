import CheckIcon from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { STEPS } from './schema'

interface StepsPanelProps {
  title: MessageKey
  /** The position of the current step. Those before it are done. */
  current: number
}

/** The title and the steps: beside the form, or above it on small screens. */
export const StepsPanel = ({ title, current }: StepsPanelProps) => {
  const { t } = useLanguage()

  return (
    <div>
      <Typography variant="h1">{t(title)}</Typography>
      <Typography
        sx={{ display: { xs: 'none', md: 'block' }, mt: 1, color: 'text.secondary' }}
      >
        {t('applyText')}
      </Typography>
      <Box
        component="ol"
        aria-label={t('stepProgress')}
        sx={{
          display: 'flex',
          flexDirection: { md: 'column' },
          gap: { xs: 1.5, md: 3.5 },
          m: 0,
          mt: { xs: 2, md: 5 },
          p: 0,
          listStyle: 'none',
        }}
      >
        {STEPS.map((step, index) => {
          const reached = index <= current
          return (
            <Box
              component="li"
              key={step.title}
              aria-current={index === current ? 'step' : undefined}
              sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 1.75 } }}
            >
              <Box
                component="span"
                sx={{
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  width: 32,
                  height: 32,
                  border: 1,
                  borderColor: reached ? 'primary.main' : 'divider',
                  borderRadius: '50%',
                  bgcolor: index === current ? 'primary.main' : undefined,
                  color:
                    index === current
                      ? 'primary.contrastText'
                      : reached
                        ? 'primary.main'
                        : 'text.secondary',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                }}
              >
                {index < current ? <CheckIcon sx={{ fontSize: 18 }} /> : index + 1}
              </Box>
              {/* On small screens there is only room for the current name. */}
              <Box
                sx={{
                  display: { xs: index === current ? 'block' : 'none', md: 'block' },
                  color: reached ? 'text.primary' : 'text.secondary',
                  fontWeight: index === current ? 600 : 400,
                }}
              >
                {t(step.title)}
              </Box>
            </Box>
          )
        })}
      </Box>
    </div>
  )
}
