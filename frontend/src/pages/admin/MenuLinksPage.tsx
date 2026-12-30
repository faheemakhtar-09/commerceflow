import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ConfirmDialog } from '../../admin/ConfirmDialog'
import { DataTable } from '../../admin/DataTable'
import { SECTION_LABELS } from '../../admin/menu-sections'
import { MenuItemForm } from '../../admin/MenuItemForm'
import { PageHeader } from '../../admin/PageHeader'
import { RowActions } from '../../admin/RowActions'
import {
  deleteMenuItem,
  getMenuItems,
  MENU_SECTIONS,
  type MenuItem,
} from '../../api/menus'
import { useLanguage } from '../../i18n/language-context'

// The API sorts by position. This also keeps each section together.
const groupBySection = (items: MenuItem[]) =>
  MENU_SECTIONS.flatMap((section) =>
    items.filter((item) => item.section === section),
  )

export const MenuLinksPage = () => {
  const { t } = useLanguage()
  const queryClient = useQueryClient()
  const [dialog, setDialog] = useState<
    { type: 'form'; item?: MenuItem } | { type: 'delete'; item: MenuItem } | null
  >(null)
  const { data, error, refetch } = useQuery({
    queryKey: ['menus', 'list'],
    queryFn: getMenuItems,
    select: groupBySection,
  })
  const close = () => setDialog(null)

  return (
    <>
      <PageHeader
        title="menuLinks"
        addLabel="addLink"
        onAdd={() => setDialog({ type: 'form' })}
      />
      <DataTable
        rows={data}
        error={error}
        onRetry={refetch}
        columns={[
          {
            label: 'linkPlace',
            render: ({ section }) => t(SECTION_LABELS[section]),
          },
          { label: 'sortOrder', render: ({ sortOrder }) => sortOrder },
          { label: 'linkText', render: ({ label }) => <strong>{label}</strong> },
          { label: 'linkTextHi', render: ({ labelHi }) => labelHi },
          { label: 'linkUrl', render: ({ url }) => url },
          {
            label: 'status',
            render: ({ isActive }) => t(isActive ? 'shown' : 'hidden'),
          },
          {
            label: 'actions',
            align: 'right',
            render: (item) => (
              <RowActions
                itemName={item.label}
                onEdit={() => setDialog({ type: 'form', item })}
                onDelete={() => setDialog({ type: 'delete', item })}
              />
            ),
          },
        ]}
      />
      {dialog?.type === 'form' && (
        <MenuItemForm item={dialog.item} onClose={close} />
      )}
      {dialog?.type === 'delete' && (
        <ConfirmDialog
          title="deleteTitle"
          text="deleteText"
          confirmLabel="delete"
          success="deleted"
          itemName={dialog.item.label}
          onConfirm={async () => {
            await deleteMenuItem(dialog.item.id)
            await queryClient.invalidateQueries({ queryKey: ['menus'] })
          }}
          onClose={close}
        />
      )}
    </>
  )
}
