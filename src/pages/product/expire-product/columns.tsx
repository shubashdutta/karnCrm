import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import CellAction from "./components/cell-action"
import StatusBadge from "./components/status-badge"
import type { IExpireProduct } from "./type"

export const useExpireProductColumns = (): ColumnDef<IExpireProduct>[] => {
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
      header: "No.",
      accessorKey: "code",
      cell: ({ row }) => (
        <span className="text-tertiary-200">{row.original.code}</span>
      ),
    },
    {
      header: "Product",
      accessorKey: "name",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.name}
        </span>
      ),
    },
    {
      header: "Category",
      accessorKey: "category",
      cell: ({ row }) => (
        <span className="text-tertiary-200">{row.original.category}</span>
      ),
    },
    {
      header: "Stock Left",
      accessorKey: "stockLeft",
    },
    {
      header: "Created",
      accessorKey: "createdAt",
    },
    {
      header: "Days Left",
      accessorKey: "daysLeft",
      cell: ({ row }) => {
        const daysLeft = row.original.daysLeft
        const isMinus = daysLeft === "-"
        return (
          <span className={isMinus ? "text-tertiary-300" : "text-success"}>
            {daysLeft}
          </span>
        )
      },
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => <StatusBadge status={row.original.status} />,
    },
    {
      id: "action",
      header: "Action",
      cell: () => <CellAction />,
      enableSorting: false,
    },
  ]
}
