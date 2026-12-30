import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import type { ReactNode } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { ErrorAlert } from './ErrorAlert'

export interface Column<T> {
  label: MessageKey
  align?: 'right'
  render: (row: T) => ReactNode
}

interface DataTableProps<T> {
  columns: Column<T>[]
  /** Undefined until the rows have loaded. */
  rows: T[] | undefined
  error: unknown
  onRetry: () => void
}

export const DataTable = <T extends { id: string }>({
  columns,
  rows,
  error,
  onRetry,
}: DataTableProps<T>) => {
  const { t } = useLanguage()

  if (error !== null && !rows) {
    return <ErrorAlert error={error} onRetry={onRetry} />
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table aria-busy={!rows}>
        <TableHead>
          <TableRow>
            {columns.map(({ label, align }) => (
              <TableCell
                key={label}
                align={align}
                sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}
              >
                {t(label)}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows?.map((row) => (
            <TableRow key={row.id}>
              {columns.map(({ label, align, render }) => (
                <TableCell key={label} align={align}>
                  {render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {rows?.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                align="center"
                sx={{ py: 5, color: 'text.secondary' }}
              >
                {t('nothingFound')}
              </TableCell>
            </TableRow>
          )}
          {!rows &&
            [1, 2, 3].map((row) => (
              <TableRow key={row}>
                <TableCell colSpan={columns.length}>
                  <Skeleton />
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
