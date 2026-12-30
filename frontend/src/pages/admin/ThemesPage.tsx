import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ConfirmDialog } from '../../admin/ConfirmDialog'
import { ErrorAlert } from '../../admin/ErrorAlert'
import { PageHeader } from '../../admin/PageHeader'
import { RowActions } from '../../admin/RowActions'
import { ThemeForm } from '../../admin/ThemeForm'
import { ThemePreview } from '../../admin/ThemePreview'
import {
  activateTheme,
  deleteTheme,
  getThemes,
  type Theme,
} from '../../api/themes'
import { useLanguage } from '../../i18n/language-context'

type OpenDialog =
  | { type: 'form'; theme?: Theme }
  | { type: 'activate' | 'delete'; theme: Theme }

export const ThemesPage = () => {
  const { t } = useLanguage()
  const queryClient = useQueryClient()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const themes = useQuery({ queryKey: ['themes', 'list'], queryFn: getThemes })
  const close = () => setDialog(null)
  // Also reloads the active theme, so the site changes at once.
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['themes'] })

  return (
    <>
      <PageHeader
        title="themes"
        addLabel="addTheme"
        onAdd={() => setDialog({ type: 'form' })}
      />
      {!themes.data && (
        <ErrorAlert error={themes.error} onRetry={themes.refetch} />
      )}
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
        }}
      >
        {themes.isPending && <Skeleton variant="rounded" height={300} />}
        {themes.data?.map((theme) => (
          <Paper
            key={theme.id}
            component="article"
            aria-label={theme.name}
            variant="outlined"
            sx={{ display: 'flex', flexDirection: 'column', p: 2 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Typography
                component="h2"
                sx={{ mr: 'auto', fontWeight: 600, overflowWrap: 'anywhere' }}
              >
                {theme.name}
              </Typography>
              {theme.isActive && (
                <Chip size="small" color="primary" label={t('activeTheme')} />
              )}
            </Box>
            <ThemePreview theme={theme} />
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                mt: 'auto',
                pt: 1.5,
              }}
            >
              <Button
                variant="outlined"
                size="small"
                disabled={theme.isActive}
                onClick={() => setDialog({ type: 'activate', theme })}
              >
                {t('activate')}
              </Button>
              <RowActions
                itemName={theme.name}
                onEdit={() => setDialog({ type: 'form', theme })}
                onDelete={
                  theme.isActive
                    ? undefined
                    : () => setDialog({ type: 'delete', theme })
                }
              />
            </Box>
          </Paper>
        ))}
      </Box>

      {dialog?.type === 'form' && (
        <ThemeForm theme={dialog.theme} onClose={close} />
      )}
      {dialog?.type === 'activate' && (
        <ConfirmDialog
          title="activateTitle"
          text="activateText"
          confirmLabel="activate"
          success="themeActivated"
          itemName={dialog.theme.name}
          onConfirm={async () => {
            await activateTheme(dialog.theme.id)
            await refresh()
          }}
          onClose={close}
        />
      )}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title="deleteTitle"
          text="deleteText"
          confirmLabel="delete"
          success="deleted"
          itemName={dialog.theme.name}
          onConfirm={async () => {
            await deleteTheme(dialog.theme.id)
            await refresh()
          }}
          onClose={close}
        />
      )}
    </>
  )
}
