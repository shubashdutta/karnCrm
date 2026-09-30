import {
  type ColumnDef,
  type ColumnFiltersState,
  type OnChangeFn,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table"
import React from "react"
import { useLocation, useSearchParams } from "react-router-dom"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import NoData from "./no-data"

interface BaseTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  isLoading?: boolean
  message: string
  getRowId?: (row: TData) => string
  rowSelection?: RowSelectionState
  onRowSelectionChange?: OnChangeFn<RowSelectionState>
}

export function BaseTable<TData, TValue>({
  message,
  isLoading,
  columns,
  data,
  getRowId,
  rowSelection,
  onRowSelectionChange,
}: BaseTableProps<TData, TValue>) {
  const [searchParams] = useSearchParams()
  const perPage = searchParams.get("perPage") ?? "10"
  const location = useLocation()
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getRowId,
    enableRowSelection: Boolean(onRowSelectionChange),
    onRowSelectionChange,
    state: {
      columnFilters,
      rowSelection,
      pagination: {
        pageSize: perPage ? parseInt(perPage, 20) : 20,
        pageIndex: 0,
      },
    },
  })

  const searchText = (location?.state as { search?: string } | null)?.search

  return (
    <div className="overflow-x-auto rounded-[12px] bg-white">
      <Table>
        <TableHeader className="bg-[#E1E3E4]">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    className="h-11 border-b border-primary-50 bg-primary-50 p-4 px-6 text-sm font-normal text-[#383737]"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody className="border-b-0">
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-12 text-center">
                Loading...
              </TableCell>
            </TableRow>
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                className="h-[50px] hover:bg-primary-50/80"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className="last:row:border-b-0 cursor-pointer border-b border-gray-300 p-4 px-6 text-xs font-normal"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 bg-white text-center"
              >
                <NoData title={searchText || message} />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
