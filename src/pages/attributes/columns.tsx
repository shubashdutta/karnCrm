import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import CellAction from "./components/cell-action"
import type { IAttribute } from "./type"

export const useAttributeColumns = (): ColumnDef<IAttribute>[] => {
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
      id: "order",
      header: "Order",
      cell: ({ row }) => (
        <span className="text-tertiary-200">
          {String(row.index + 1).padStart(2, "0")}
        </span>
      ),
    },
    {
      header: "Name",
      accessorKey: "name",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.name}
        </span>
      ),
    },
    {
      id: "values",
      header: "Values",
      cell: ({ row }) => (
        <span className="text-tertiary-200">
          {row.original?.values?.map((option) => option.value).join(", ")}
        </span>
      ),
      enableSorting: false,
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction attribute={row.original} />,
      enableSorting: false,
    },
  ]
}
