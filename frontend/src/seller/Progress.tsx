import CheckIcon from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface ProgressProps {
  steps: readonly MessageKey[]
  /** The position of the current step. Those before it are done. */
  current: number
}

export const Progress = ({ steps, current }: ProgressProps) => {
  const { t } = useLanguage()

  return (
    <Box
      component="ol"
      aria-label={t('stepProgress')}
      sx={{
        display: 'flex',
        gap: 1,
        m: 0,
        mb: 4,
        p: 0,
        listStyle: 'none',
      }}
    >
      {steps.map((step, index) => {
        const reached = index <= current
        return (
          <Box
            component="li"
            key={step}
            aria-current={index === current ? 'step' : undefined}
            sx={{
              flex: 1,
              minWidth: 0,
              pt: 1,
              borderTop: 3,
              borderColor: reached ? 'primary.main' : 'divider',
              color: reached ? 'text.primary' : 'text.secondary',
              fontSize: '0.875rem',
              fontWeight: index === current ? 600 : 400,
            }}
          >
            {index < current && (
              <CheckIcon
                sx={{ mr: 0.5, fontSize: '1.1em', verticalAlign: '-0.15em' }}
              />
            )}
            {t(step)}
          </Box>
        )
      })}
    </Box>
  )
}
