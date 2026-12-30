import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import {
  deleteCatalogGroup,
  getCatalogGroups,
  type CatalogGroup,
  type CatalogGroupKind,
} from '../api/catalog'
import { CatalogGroupForm } from './CatalogGroupForm'
import { ConfirmDialog } from './ConfirmDialog'
import { DataTable } from './DataTable'
import { PageHeader } from './PageHeader'
import { RowActions } from './RowActions'

type OpenDialog =
  | { type: 'form'; item?: CatalogGroup }
  | { type: 'delete'; item: CatalogGroup }

/** The page for categories, and the same page for brands. */
export const CatalogGroupManager = ({ kind }: { kind: CatalogGroupKind }) => {
  const queryClient = useQueryClient()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const { data, error, refetch } = useQuery({
    queryKey: [kind],
    queryFn: () => getCatalogGroups(kind),
  })
  const close = () => setDialog(null)

  return (
    <>
      <PageHeader
        title={kind}
        addLabel={kind === 'categories' ? 'addCategory' : 'addBrand'}
        onAdd={() => setDialog({ type: 'form' })}
      />
      <DataTable
        rows={data}
        error={error}
        onRetry={refetch}
        columns={[
          { label: 'itemName', render: (item) => <strong>{item.name}</strong> },
          { label: 'description', render: (item) => item.description },
          {
            label: 'actions',
            align: 'right',
            render: (item) => (
              <RowActions
                itemName={item.name}
                onEdit={() => setDialog({ type: 'form', item })}
                onDelete={() => setDialog({ type: 'delete', item })}
              />
            ),
          },
        ]}
      />
      {dialog?.type === 'form' && (
        <CatalogGroupForm kind={kind} item={dialog.item} onClose={close} />
      )}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title="deleteTitle"
          text="deleteText"
          confirmLabel="delete"
          itemName={dialog.item.name}
          onConfirm={async () => {
            await deleteCatalogGroup(kind, dialog.item.id)
            await queryClient.invalidateQueries({ queryKey: [kind] })
          }}
          onClose={close}
        />
      )}
    </>
  )
}
