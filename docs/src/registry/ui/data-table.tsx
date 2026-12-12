/* eslint-disable camelcase */
// Thin re-export of TanStack Table v9 so the rest of the registry can import everything from one place.
// Pair it with `table.tsx`:
//
//   const table = useTable({ features, columns, data })
//   <TableRow>{row.getAllCells().map((cell) => <TableCell key={cell.id}><FlexRender cell={cell} /></TableCell>)}</TableRow>
export {
  FlexRender,
  createColumnHelper,
  tableFeatures,
  useTable,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  sortFn_alphanumeric
} from '@tanstack/react-table'
export type { ColumnDef, SortingState, PaginationState, RowSelectionState } from '@tanstack/react-table'
