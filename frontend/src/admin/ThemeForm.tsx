import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { saveTheme, type Theme, type ThemeInput } from '../api/themes'
import { FormField } from '../components/FormField'
import { SelectField } from '../components/SelectField'
import { zodForm } from '../components/zod-form'
import { useLanguage } from '../i18n/language-context'
import { DEFAULT_THEME } from '../theme/default-theme'
import { FormDialog } from './FormDialog'
import { themeSchema, type ThemeFormValues } from './schemas'
import { ThemePreview } from './ThemePreview'

// Only fonts that work: Poppins is loaded in index.html, and the others are
// already on people's devices.
const FONTS = [
  { value: 'Poppins, Arial, sans-serif', label: 'Poppins' },
  { value: 'Arial, sans-serif', label: 'Arial' },
  { value: 'Verdana, sans-serif', label: 'Verdana' },
  { value: 'Georgia, serif', label: 'Georgia' },
]

const COLOR_FIELDS = [
  'primaryColor',
  'secondaryColor',
  'backgroundColor',
  'textColor',
] as const

const toFormValues = (theme: Theme | undefined): ThemeFormValues => {
  const source = theme ?? DEFAULT_THEME
  return {
    name: theme?.name ?? '',
    mode: source.mode,
    primaryColor: source.primaryColor,
    secondaryColor: source.secondaryColor,
    backgroundColor: source.backgroundColor,
    textColor: source.textColor,
    fontFamily: source.fontFamily,
    borderRadius: source.borderRadius,
    logoUrl: source.logoUrl ?? '',
  }
}

/** Replaces values that are still being typed, which cannot be drawn. */
const toPreview = (values: ThemeFormValues) => {
  const preview = { ...DEFAULT_THEME, mode: values.mode, fontFamily: values.fontFamily }
  for (const field of COLOR_FIELDS) {
    const result = themeSchema.shape[field].safeParse(values[field])
    if (result.success) preview[field] = result.data
  }
  const radius = themeSchema.shape.borderRadius.safeParse(values.borderRadius)
  if (radius.success) preview.borderRadius = radius.data
  return preview
}

interface ThemeFormProps {
  /** The theme to edit, or undefined to add one. */
  theme: Theme | undefined
  onClose: () => void
}

export const ThemeForm = ({ theme, onClose }: ThemeFormProps) => {
  const { t } = useLanguage()
  const queryClient = useQueryClient()
  const initialValues = toFormValues(theme)
  const { register, handleSubmit, formState, control, setValue } = useForm({
    resolver: zodForm(themeSchema),
    defaultValues: initialValues,
  })
  const values = { ...initialValues, ...useWatch({ control }) }
  const preview = toPreview(values)

  const save = useMutation({
    mutationFn: (input: ThemeInput) => saveTheme(input, theme?.id),
    meta: { success: 'saved' },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['themes'] })
      onClose()
    },
  })

  // Keeps a font that was set with the API and is not in the list.
  const fonts = FONTS.some(({ value }) => value === initialValues.fontFamily)
    ? FONTS
    : [
        { value: initialValues.fontFamily, label: initialValues.fontFamily },
        ...FONTS,
      ]

  return (
    <FormDialog
      title={theme ? 'editTheme' : 'addTheme'}
      maxWidth="md"
      loading={save.isPending}
      onSubmit={handleSubmit(({ logoUrl, ...input }) =>
        save.mutate({ ...input, logoUrl: logoUrl || null }),
      )}
      onClose={onClose}
    >
      {theme?.isActive && (
        <Alert severity="info" sx={{ mb: 2.5 }}>
          {t('liveNote')}
        </Alert>
      )}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 280px' },
          columnGap: 4,
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            columnGap: 2,
            alignItems: 'start',
          }}
        >
          <FormField
            {...register('name')}
            label="itemName"
            error={formState.errors.name}
            autoFocus
          />
          <SelectField
            {...register('mode')}
            label="mode"
            options={[
              { value: 'light', label: t('light') },
              { value: 'dark', label: t('dark') },
            ]}
          />
          {COLOR_FIELDS.map((field) => (
            <FormField
              key={field}
              {...register(field)}
              label={field}
              error={formState.errors[field]}
              startAdornment={
                <Box
                  component="input"
                  type="color"
                  aria-label={`${t('pickColor')}: ${t(field)}`}
                  value={preview[field].toLowerCase()}
                  onChange={(event) =>
                    setValue(field, event.target.value, {
                      shouldValidate: true,
                    })
                  }
                  sx={{
                    flexShrink: 0,
                    width: 36,
                    height: 32,
                    mr: 1,
                    p: 0,
                    border: 0,
                    bgcolor: 'transparent',
                    cursor: 'pointer',
                  }}
                />
              }
            />
          ))}
          <SelectField
            {...register('fontFamily')}
            label="font"
            options={fonts}
          />
          <FormField
            {...register('borderRadius', { valueAsNumber: true })}
            label="cornerRadius"
            error={formState.errors.borderRadius}
            type="number"
            inputProps={{ min: 0, max: 50 }}
          />
          <Box sx={{ gridColumn: '1 / -1' }}>
            <FormField
              {...register('logoUrl')}
              label="logoUrl"
              error={formState.errors.logoUrl}
              type="url"
              placeholder="https://"
            />
          </Box>
        </Box>
        <Box sx={{ mb: 2.5 }}>
          <Typography sx={{ mb: 1, fontWeight: 500 }}>{t('preview')}</Typography>
          <ThemePreview theme={preview} />
        </Box>
      </Box>
    </FormDialog>
  )
}
