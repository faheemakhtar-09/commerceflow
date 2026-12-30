import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  saveCatalogGroup,
  type CatalogGroupInputs,
  type CatalogGroupKind,
} from '../api/catalog'

/** Creates an item, or updates the one with this id, then closes the form. */
export const useSaveCatalogGroup = <K extends CatalogGroupKind>(
  kind: K,
  id: string | undefined,
  onClose: () => void,
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CatalogGroupInputs[K]) =>
      saveCatalogGroup(kind, input, id),
    meta: { success: 'saved' },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [kind] })
      onClose()
    },
  })
}
