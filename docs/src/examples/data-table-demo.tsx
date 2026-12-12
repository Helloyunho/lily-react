/* eslint-disable camelcase */
import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon, ChevronsUpDownIcon } from 'lucide-react'
import { FlexRender, createColumnHelper, createSortedRowModel, rowSortingFeature, sortFn_alphanumeric, tableFeatures, useTable, type SortingState } from '@/registry/ui/data-table'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/registry/ui/table'

type Invoice = { invoice: string, status: string, amount: number }

const data: Invoice[] = [
  { invoice: 'INV001', status: 'Paid', amount: 250 },
  { invoice: 'INV002', status: 'Pending', amount: 150 },
  { invoice: 'INV003', status: 'Unpaid', amount: 350 },
  { invoice: 'INV004', status: 'Paid', amount: 450 },
  { invoice: 'INV005', status: 'Pending', amount: 550 }
]

const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { alphanumeric: sortFn_alphanumeric } })
const helper = createColumnHelper<typeof features, Invoice>()
const columns = helper.columns([
  helper.accessor('invoice', { header: 'Invoice' }),
  helper.accessor('status', { header: 'Status' }),
  helper.accessor('amount', {
    header: 'Amount',
    cell: ({ row }) => <span className='block text-right font-medium'>${row.original.amount.toFixed(2)}</span>
  })
])

export default function DataTableDemo () {
  const [sorting, setSorting] = useState<SortingState>([])
  const table = useTable({
    features,
    columns,
    data,
    state: { sorting },
    onSortingChange: setSorting
  })

  return (
    <div className='w-full max-w-lg'>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => {
                const sorted = header.column.getIsSorted()
                return (
                  <TableHead key={header.id} className={header.column.id === 'amount' ? 'text-right' : ''}>
                    {!header.isPlaceholder && (
                      <button
                        type='button'
                        onClick={header.column.getToggleSortingHandler()}
                        className='inline-flex items-center gap-1 transition-colors duration-150 outline-none hover:text-(--text)'
                      >
                        <FlexRender header={header} />
                        {sorted === 'asc'
                          ? <ChevronUpIcon className='size-3' aria-hidden='true' />
                          : sorted === 'desc'
                            ? <ChevronDownIcon className='size-3' aria-hidden='true' />
                            : <ChevronsUpDownIcon className='size-3 text-(--text)/40' aria-hidden='true' />}
                      </button>
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getAllCells().map((cell) => (
                <TableCell key={cell.id} className={cell.column.id === 'invoice' ? 'font-medium' : ''}>
                  <FlexRender cell={cell} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
