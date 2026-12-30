import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type ComponentType } from 'react'
import {
  deleteCatalogGroup,
  type CatalogGroupKind,
  type CatalogGroups,
} from '../api/catalog'
import { catalogGroupsQuery } from '../catalog/use-categories'
import type { MessageKey } from '../i18n/messages'
import { ConfirmDialog } from './ConfirmDialog'
import { DataTable, type Column } from './DataTable'
import { PageHeader } from './PageHeader'
import { RowActions } from './RowActions'

interface CatalogGroupManagerProps<K extends CatalogGroupKind> {
  kind: K
  addLabel: MessageKey
  columns: Column<CatalogGroups[K]>[]
  Form: ComponentType<{
    item: CatalogGroups[K] | undefined
    onClose: () => void
  }>
}

/** The parts that the categories page and the brands page share. */
export const CatalogGroupManager = <K extends CatalogGroupKind>({
  kind,
  addLabel,
  columns,
  Form,
}: CatalogGroupManagerProps<K>) => {
  type Item = CatalogGroups[K]
  const queryClient = useQueryClient()
  const [dialog, setDialog] = useState<
    { type: 'form'; item?: Item } | { type: 'delete'; item: Item } | null
  >(null)
  const { data, error, refetch } = useQuery(catalogGroupsQuery(kind))
  const close = () => setDialog(null)

  return (
    <>
      <PageHeader
        title={kind}
        addLabel={addLabel}
        onAdd={() => setDialog({ type: 'form' })}
      />
      <DataTable
        rows={data}
        error={error}
        onRetry={refetch}
        columns={[
          ...columns,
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
      {dialog?.type === 'form' && <Form item={dialog.item} onClose={close} />}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title="deleteTitle"
          text="deleteText"
          confirmLabel="delete"
          success="deleted"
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
