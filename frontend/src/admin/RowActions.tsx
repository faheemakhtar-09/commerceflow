import DeleteIcon from '@mui/icons-material/DeleteOutlined'
import EditIcon from '@mui/icons-material/EditOutlined'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useLanguage } from '../i18n/language-context'

interface RowActionsProps {
  /** Tells screen readers which row the buttons belong to. */
  itemName: string
  onEdit?: () => void
  onDelete?: () => void
}

export const RowActions = ({ itemName, onEdit, onDelete }: RowActionsProps) => {
  const { t } = useLanguage()

  return (
    <Box sx={{ whiteSpace: 'nowrap' }}>
      {onEdit && (
        <IconButton aria-label={`${t('edit')}: ${itemName}`} onClick={onEdit}>
          <EditIcon fontSize="small" />
        </IconButton>
      )}
      {onDelete && (
        <IconButton
          aria-label={`${t('delete')}: ${itemName}`}
          onClick={onDelete}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      )}
    </Box>
  )
}
