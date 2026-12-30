import MuiPagination from '@mui/material/Pagination'
import type { Pagination } from '../api/pagination'

interface PagesProps {
  pagination: Pagination | undefined
  onChange: (page: number) => void
}

export const Pages = ({ pagination, onChange }: PagesProps) => {
  // Also shown past the last page, which can happen after deleting its rows.
  if (!pagination || (pagination.totalPages <= 1 && pagination.page === 1)) {
    return null
  }

  return (
    <MuiPagination
      count={Math.max(pagination.totalPages, 1)}
      page={pagination.page}
      onChange={(_event, page) => onChange(page)}
      color="primary"
      sx={{ mt: 2.5, '& ul': { justifyContent: 'center' } }}
    />
  )
}
