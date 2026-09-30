import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import type { IMedia } from "./type"
import CellAction from "./components/cell-action"

export const useColumns = (): ColumnDef<IMedia>[] => {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
    },
    {
      id: "s.n",
      header: "S.N",
      cell: ({ row }) => (
        <span className="text-tertiary-200">
          {String(row.index + 1).padStart(2, "0")}
        </span>
      ),
    },
    {
      header: "FileName",
      accessorKey: "fileName",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.fileName}
        </span>
      ),
    },
    {
      id: "extension",
      header: "Extension",
      accessorKey: "extension",
      cell: ({ row }) => (
        <span className="text-tertiary-200">{row.original.extension}</span>
      ),
    },
    {
      header: "Name",
      accessorKey: "originalName",
      cell: ({ row }) => (
        <span className="max-w-[20rem] truncate text-tertiary-200">
          {row.original.originalName}
        </span>
      ),
    },
    {
      header: "Size",
      accessorKey: "size",
      cell: ({ row }) => (
        <span className="max-w-[20rem] truncate text-tertiary-200">
          {row.original.size}
        </span>
      ),
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: ({ row }) => (
        <span className="max-w-[20rem] truncate text-tertiary-200">
          {row.original.type}
        </span>
      ),
    },

    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction Media={row.original} />,
      enableSorting: false,
    },
  ]
}
