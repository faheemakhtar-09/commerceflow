import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import {
  saveCatalogGroup,
  type CatalogGroup,
  type CatalogGroupInput,
  type CatalogGroupKind,
} from '../api/catalog'
import { FormField } from '../components/FormField'
import { zodForm } from '../components/zod-form'
import { FormDialog } from './FormDialog'
import { catalogGroupSchema } from './schemas'

interface CatalogGroupFormProps {
  kind: CatalogGroupKind
  /** The item to edit, or undefined to add one. */
  item: CatalogGroup | undefined
  onClose: () => void
}

export const CatalogGroupForm = ({
  kind,
  item,
  onClose,
}: CatalogGroupFormProps) => {
  const queryClient = useQueryClient()
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(catalogGroupSchema),
    defaultValues: {
      name: item?.name ?? '',
      description: item?.description ?? '',
    },
  })
  const save = useMutation({
    mutationFn: (values: CatalogGroupInput) =>
      saveCatalogGroup(kind, values, item?.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [kind] })
      onClose()
    },
  })

  const addTitle = kind === 'categories' ? 'addCategory' : 'addBrand'
  const editTitle = kind === 'categories' ? 'editCategory' : 'editBrand'

  return (
    <FormDialog
      title={item ? editTitle : addTitle}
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
