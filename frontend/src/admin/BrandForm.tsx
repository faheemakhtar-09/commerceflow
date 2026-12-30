import { useForm } from 'react-hook-form'
import type { Brand } from '../api/catalog'
import { FormField } from '../components/FormField'
import { zodForm } from '../components/zod-form'
import { FormDialog } from './FormDialog'
import { brandSchema } from './schemas'
import { useSaveCatalogGroup } from './use-save-catalog-group'

interface BrandFormProps {
  /** The brand to edit, or undefined to add one. */
  item: Brand | undefined
  onClose: () => void
}

export const BrandForm = ({ item, onClose }: BrandFormProps) => {
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(brandSchema),
    defaultValues: {
      name: item?.name ?? '',
      description: item?.description ?? '',
    },
  })
  const save = useSaveCatalogGroup('brands', item?.id, onClose)

  return (
    <FormDialog
      title={item ? 'editBrand' : 'addBrand'}
      loading={save.isPending}
      error={save.error}
      onSubmit={handleSubmit(({ name, description }) =>
        save.mutate({ name, description: description || null }),
      )}
      onClose={onClose}
    >
      <FormField
        {...register('name')}
        label="itemName"
        error={formState.errors.name}
        autoFocus
      />
      <FormField
        {...register('description')}
        label="description"
        error={formState.errors.description}
        multiline
        minRows={3}
      />
    </FormDialog>
  )
}
