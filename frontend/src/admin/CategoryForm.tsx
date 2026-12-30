import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import { useForm } from 'react-hook-form'
import type { Category } from '../api/catalog'
import { FormField } from '../components/FormField'
import { zodForm } from '../components/zod-form'
import { useLanguage } from '../i18n/language-context'
import { FormDialog } from './FormDialog'
import { categorySchema } from './schemas'
import { useSaveCatalogGroup } from './use-save-catalog-group'

interface CategoryFormProps {
  /** The category to edit, or undefined to add one. */
  item: Category | undefined
  onClose: () => void
}

export const CategoryForm = ({ item, onClose }: CategoryFormProps) => {
  const { t } = useLanguage()
  const { register, handleSubmit, formState, getValues } = useForm({
    resolver: zodForm(categorySchema),
    defaultValues: {
      name: item?.name ?? '',
      nameHi: item?.nameHi ?? '',
      slug: item?.slug ?? '',
      description: item?.description ?? '',
      imageUrl: item?.imageUrl ?? '',
      sortOrder: item?.sortOrder ?? 100,
      showInMenu: item?.showInMenu ?? true,
    },
  })
  const { errors } = formState
  const save = useSaveCatalogGroup('categories', item?.id, onClose)

  return (
    <FormDialog
      title={item ? 'editCategory' : 'addCategory'}
      loading={save.isPending}
      error={save.error}
      onSubmit={handleSubmit((values) =>
        save.mutate({
          ...values,
          nameHi: values.nameHi || null,
          slug: values.slug || undefined,
          description: values.description || null,
          imageUrl: values.imageUrl || null,
        }),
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
          {...register('name')}
          label="itemName"
          error={errors.name}
          autoFocus
        />
        <FormField
          {...register('nameHi')}
          label="nameHi"
          error={errors.nameHi}
        />
        <FormField
          {...register('slug')}
          label="linkName"
          hint={item ? 'linkNameEditHint' : 'linkNameAddHint'}
          error={errors.slug}
          placeholder="home-and-kitchen"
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
        {...register('imageUrl')}
        label="imageLink"
        error={errors.imageUrl}
        type="url"
        placeholder="https://"
      />
      <FormField
        {...register('description')}
        label="description"
        error={errors.description}
        multiline
        minRows={2}
      />
      <FormControlLabel
        control={
          <Checkbox
            {...register('showInMenu')}
            defaultChecked={getValues('showInMenu')}
          />
        }
        label={t('showInMenu')}
        sx={{ mb: 1 }}
      />
    </FormDialog>
  )
}
