import Box from '@mui/material/Box'
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { ConfirmDialog } from '../../admin/ConfirmDialog'
import { DataTable } from '../../admin/DataTable'
import { ErrorAlert } from '../../admin/ErrorAlert'
import { PageHeader } from '../../admin/PageHeader'
import { Pages } from '../../admin/Pages'
import { StatusSelect } from '../../admin/StatusSelect'
import { useFormat } from '../../admin/use-format'
import {
  getUsers,
  setUserStatus,
  USER_STATUSES,
  type UserAccount,
  type UserStatus,
} from '../../api/users'
import { useCurrentUser } from '../../auth/use-auth'
import { useLanguage } from '../../i18n/language-context'

const USERS_KEY = ['admin', 'users']

const displayName = ({ name, phone, email }: UserAccount) =>
  name ?? phone ?? email ?? ''

export const UsersPage = () => {
  const { t } = useLanguage()
  const { formatDate } = useFormat()
  const queryClient = useQueryClient()
  const currentUser = useCurrentUser().user
  const [toBlock, setToBlock] = useState<{
    user: UserAccount
    status: UserStatus
  } | null>(null)
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Math.trunc(Number(params.get('page')))) || 1

  const users = useQuery({
    queryKey: [...USERS_KEY, page],
    queryFn: () => getUsers(page),
    placeholderData: keepPreviousData,
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: USERS_KEY })
  const activate = useMutation({
    mutationFn: (id: string) => setUserStatus(id, 'ACTIVE'),
    onSettled: refresh,
  })

  return (
    <>
      <PageHeader title="users" />
      <ErrorAlert error={activate.error} />
      <DataTable
        rows={users.data?.users}
        error={users.error}
        onRetry={users.refetch}
        columns={[
          {
            label: 'itemName',
            render: ({ name }) =>
              name ? (
                <strong>{name}</strong>
              ) : (
                <Box component="span" sx={{ color: 'text.secondary' }}>
                  {t('noName')}
                </Box>
              ),
          },
          {
            label: 'contact',
            render: ({ email, phone }) => (
              <>
                {email && <div>{email}</div>}
                {phone && <div>{phone}</div>}
              </>
            ),
          },
          { label: 'role', render: ({ role }) => role },
          { label: 'joined', render: ({ createdAt }) => formatDate(createdAt) },
          {
            label: 'status',
            render: (user) => (
              <StatusSelect
                value={user.status}
                options={USER_STATUSES}
                itemName={displayName(user)}
                disabled={user.id === currentUser?.id || activate.isPending}
                onChange={(status) =>
                  status === 'ACTIVE'
                    ? activate.mutate(user.id)
                    : setToBlock({ user, status })
                }
              />
            ),
          },
        ]}
      />
      <Pages
        pagination={users.data?.pagination}
        onChange={(next) => setParams({ page: String(next) })}
      />

      {toBlock && (
        <ConfirmDialog
          title="blockTitle"
          text="blockText"
          confirmLabel="block"
          itemName={displayName(toBlock.user)}
          onConfirm={async () => {
            await setUserStatus(toBlock.user.id, toBlock.status)
            await refresh()
          }}
          onClose={() => setToBlock(null)}
        />
      )}
    </>
  )
}
