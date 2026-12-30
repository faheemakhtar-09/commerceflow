import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { MENU_SECTIONS, saveMenuItem, type MenuItem } from '../api/menus'
import { FormField } from '../components/FormField'
import { SelectField } from '../components/SelectField'
import { zodForm } from '../components/zod-form'
import { useLanguage } from '../i18n/language-context'
import { FormDialog } from './FormDialog'
import { SECTION_LABELS } from './menu-sections'
import { menuItemSchema } from './schemas'

interface MenuItemFormProps {
  /** The link to edit, or undefined to add one. */
  item: MenuItem | undefined
  onClose: () => void
}

export const MenuItemForm = ({ item, onClose }: MenuItemFormProps) => {
  const { t } = useLanguage()
  const queryClient = useQueryClient()
  const { register, handleSubmit, formState, getValues } = useForm({
    resolver: zodForm(menuItemSchema),
    defaultValues: {
      section: item?.section ?? 'HEADER',
      label: item?.label ?? '',
      labelHi: item?.labelHi ?? '',
      url: item?.url ?? '',
      sortOrder: item?.sortOrder ?? 100,
      isActive: item?.isActive ?? true,
    },
  })
  const { errors } = formState
  const save = useMutation({
    mutationFn: (input: Omit<MenuItem, 'id'>) => saveMenuItem(input, item?.id),
    meta: { success: 'saved' },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['menus'] })
      onClose()
    },
  })

  return (
    <FormDialog
      title={item ? 'editLink' : 'addLink'}
      loading={save.isPending}
      onSubmit={handleSubmit((values) =>
        save.mutate({ ...values, labelHi: values.labelHi || null }),
      )}
      onClose={onClose}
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
          {...register('label')}
          label="linkText"
          error={errors.label}
          autoFocus
        />
        <FormField
          {...register('labelHi')}
          label="linkTextHi"
          error={errors.labelHi}
        />
        <SelectField
          {...register('section')}
          label="linkPlace"
          options={MENU_SECTIONS.map((section) => ({
            value: section,
            label: t(SECTION_LABELS[section]),
          }))}
        />
        <FormField
          {...register('sortOrder', { valueAsNumber: true })}
          label="sortOrder"
          hint="sortOrderHint"
          error={errors.sortOrder}
          type="number"
          inputProps={{ min: 0, max: 9999 }}
        />
      </Box>
      <FormField
        {...register('url')}
        label="linkUrl"
        hint="linkUrlHint"
        error={errors.url}
        placeholder="/contact"
      />
      <FormControlLabel
        control={
          <Checkbox
            {...register('isActive')}
            defaultChecked={getValues('isActive')}
          />
        }
        label={t('showLink')}
        sx={{ mb: 1 }}
      />
    </FormDialog>
  )
}
