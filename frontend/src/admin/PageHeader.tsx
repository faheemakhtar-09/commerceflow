import AddIcon from '@mui/icons-material/Add'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface PageHeaderProps {
  title: MessageKey
  addLabel?: MessageKey
  onAdd?: () => void
}

export const PageHeader = ({ title, addLabel, onAdd }: PageHeaderProps) => {
  const { t } = useLanguage()

  return (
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
      <Typography variant="h2" component="h1">
        {t(title)}
      </Typography>
      {addLabel && (
        <Button variant="contained" startIcon={<AddIcon />} onClick={onAdd}>
          {t(addLabel)}
        </Button>
      )}
    </Box>
  )
}
