import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Select from '@mui/material/Select'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router'
import { AdminSampleNotice } from '../../admin/AdminSampleNotice'
import { DataTable } from '../../admin/DataTable'
import { PageHeader } from '../../admin/PageHeader'
import { Pages } from '../../admin/Pages'
import { SELLERS_KEY } from '../../admin/sellers-key'
import { SellerStatus } from '../../admin/SellerStatus'
import { useFormat } from '../../admin/use-format'
import { getVendors, VENDOR_STATUSES } from '../../api/vendors'
import { useLanguage } from '../../i18n/language-context'

/** Everyone who applied to sell, newest first. */
export const SellersPage = () => {
  const { t } = useLanguage()
  const { formatDate } = useFormat()

  // The filter is in the address, so Back and refresh keep it.
  const [params, setParams] = useSearchParams()
  const page = Math.max(1, Math.trunc(Number(params.get('page')))) || 1
  const status = VENDOR_STATUSES.find((value) => value === params.get('status'))

  const sellers = useQuery({
    queryKey: [...SELLERS_KEY, { page, status }],
    queryFn: () => getVendors(page, status),
    placeholderData: keepPreviousData,
  })

  return (
    <>
      <PageHeader title="sellers" />
      <AdminSampleNotice />
      <Select
        native
        size="small"
        value={status ?? ''}
        inputProps={{ 'aria-label': t('status') }}
        onChange={({ target }) =>
          setParams(target.value ? { status: target.value } : {})
        }
        sx={{ mb: 2, bgcolor: 'background.paper' }}
      >
        <option value="">{t('allSellers')}</option>
        {VENDOR_STATUSES.map((value) => (
          <option key={value} value={value}>
            {t(value)}
          </option>
        ))}
      </Select>
      <DataTable
        rows={sellers.data?.vendors}
        error={sellers.error}
        onRetry={sellers.refetch}
        columns={[
          {
            label: 'shopName',
            render: ({ shopName, ownerName }) => (
              <>
                <strong>{shopName}</strong>
                <Box sx={{ color: 'text.secondary' }}>{ownerName}</Box>
              </>
            ),
          },
          {
            label: 'contact',
            render: ({ email, phone }) => (
              <>
                <div>{phone}</div>
                <div>{email}</div>
              </>
            ),
          },
          { label: 'place', render: ({ city }) => city },
          { label: 'sentOn', render: ({ createdAt }) => formatDate(createdAt) },
          {
            label: 'status',
            render: (seller) => <SellerStatus status={seller.status} />,
          },
          {
            label: 'actions',
            align: 'right',
            render: ({ id, shopName }) => (
              <Button
                component={Link}
                to={`/admin/sellers/${id}`}
                variant="outlined"
                size="small"
                aria-label={`${t('open')}: ${shopName}`}
              >
                {t('open')}
              </Button>
            ),
          },
        ]}
      />
      <Pages
        pagination={sellers.data?.pagination}
        onChange={(next) =>
          setParams({ ...(status && { status }), page: String(next) })
        }
      />
    </>
  )
}
