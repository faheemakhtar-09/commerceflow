import SearchIcon from '@mui/icons-material/Search'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import OutlinedInput from '@mui/material/OutlinedInput'
import Select from '@mui/material/Select'
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useState, type SubmitEvent } from 'react'
import { useSearchParams } from 'react-router'
import { ConfirmDialog } from '../../admin/ConfirmDialog'
import { DataTable } from '../../admin/DataTable'
import { ErrorAlert } from '../../admin/ErrorAlert'
import { PageHeader } from '../../admin/PageHeader'
import { Pages } from '../../admin/Pages'
import { RowActions } from '../../admin/RowActions'
import { StatusSelect } from '../../admin/StatusSelect'
import { useFormat } from '../../admin/use-format'
import {
  deleteProduct,
  getCatalogGroups,
  getProducts,
  PRODUCT_STATUSES,
  setProductStatus,
  type Product,
  type ProductFilters,
  type ProductStatus,
} from '../../api/catalog'
import { useLanguage } from '../../i18n/language-context'

const PRODUCTS_KEY = ['admin', 'products']

const readFilters = (params: URLSearchParams): ProductFilters => ({
  page: Math.max(1, Math.trunc(Number(params.get('page')))) || 1,
  search: params.get('search') ?? undefined,
  categoryId: params.get('category') ?? undefined,
  status:
    PRODUCT_STATUSES.find((status) => status === params.get('status')) ?? 'ALL',
})

export const ProductsPage = () => {
  const { t } = useLanguage()
  const { formatPrice, formatDate } = useFormat()
  const queryClient = useQueryClient()
  const [toDelete, setToDelete] = useState<Product | null>(null)

  // The filters are in the address, so Back and refresh keep them.
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const setParam = (name: string, value: string) =>
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(name, value)
      else next.delete(name)
      if (name !== 'page') next.delete('page')
      return next
    })

  const products = useQuery({
    queryKey: [...PRODUCTS_KEY, filters],
    queryFn: () => getProducts(filters),
    placeholderData: keepPreviousData,
  })
  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCatalogGroups('categories'),
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: PRODUCTS_KEY })
  const changeStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ProductStatus }) =>
      setProductStatus(id, status),
    onSettled: refresh,
  })

  const handleSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = String(new FormData(event.currentTarget).get('search'))
    setParam('search', text.trim())
  }

  return (
    <>
      <PageHeader title="products" />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr auto auto' },
          gap: 1.5,
          mb: 2,
          '& .MuiInputBase-root': { bgcolor: 'background.paper' },
        }}
      >
        <form role="search" onSubmit={handleSearch}>
          <OutlinedInput
            key={filters.search}
            name="search"
            type="search"
            size="small"
            fullWidth
            defaultValue={filters.search}
            placeholder={t('searchProducts')}
            inputProps={{ 'aria-label': t('searchProducts'), maxLength: 100 }}
            endAdornment={
              <IconButton type="submit" size="small" aria-label={t('search')}>
                <SearchIcon fontSize="small" />
              </IconButton>
            }
          />
        </form>
        <Select
          native
          size="small"
          value={filters.categoryId ?? ''}
          inputProps={{ 'aria-label': t('category') }}
          onChange={(event) => setParam('category', event.target.value)}
        >
          <option value="">{t('allCategories')}</option>
          {categories.data?.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </Select>
        <Select
          native
          size="small"
          value={filters.status === 'ALL' ? '' : filters.status}
          inputProps={{ 'aria-label': t('status') }}
          onChange={(event) => setParam('status', event.target.value)}
        >
          <option value="">{t('allStatuses')}</option>
          {PRODUCT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {t(status)}
            </option>
          ))}
        </Select>
      </Box>

      <ErrorAlert error={changeStatus.error} />
      <DataTable
        rows={products.data?.products}
        error={products.error}
        onRetry={products.refetch}
        columns={[
          {
            label: 'image',
            render: ({ name, images }) => (
              <Avatar
                variant="rounded"
                src={images[0]?.url}
                alt=""
                slotProps={{ img: { referrerPolicy: 'no-referrer' } }}
              >
                {name[0]}
              </Avatar>
            ),
          },
          { label: 'itemName', render: ({ name }) => <strong>{name}</strong> },
          { label: 'category', render: ({ category }) => category.name },
          { label: 'brand', render: ({ brand }) => brand?.name },
          {
            label: 'price',
            align: 'right',
            render: ({ price }) => formatPrice(price),
          },
          { label: 'added', render: ({ createdAt }) => formatDate(createdAt) },
          {
            label: 'status',
            render: ({ id, name, status }) => (
              <StatusSelect
                // Shows the new status while it is being saved.
                value={
                  changeStatus.isPending && changeStatus.variables.id === id
                    ? changeStatus.variables.status
                    : status
                }
                options={PRODUCT_STATUSES}
                itemName={name}
                disabled={changeStatus.isPending}
                onChange={(next) => changeStatus.mutate({ id, status: next })}
              />
            ),
          },
          {
            label: 'actions',
            align: 'right',
            render: (product) => (
              <RowActions
                itemName={product.name}
                onDelete={() => setToDelete(product)}
              />
            ),
          },
        ]}
      />
      <Pages
        pagination={products.data?.pagination}
        onChange={(page) => setParam('page', String(page))}
      />

      {toDelete && (
        <ConfirmDialog
          title="deleteTitle"
          text="deleteText"
          confirmLabel="delete"
          itemName={toDelete.name}
          onConfirm={async () => {
            await deleteProduct(toDelete.id)
            await refresh()
          }}
          onClose={() => setToDelete(null)}
        />
      )}
    </>
  )
}
