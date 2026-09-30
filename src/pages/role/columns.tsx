import type { ColumnDef } from "@tanstack/react-table"
import CellAction from "./components/cell-action"
import StatusSwitch from "./components/status-switch"
import type { IRole } from "./type"
import { Checkbox } from "@/components/ui/checkbox"

export const useRoleColumns = (): ColumnDef<IRole>[] => {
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
      id: "sn",
      header: "S.N",
      cell: ({ row }) => (
        <span className="text-tertiary-200">
          {String(row.index + 1).padStart(2, "0")}
        </span>
      ),
    },
    {
      header: "Role Name",
      accessorKey: "name",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.name}
        </span>
      ),
    },
    {
      header: "Description",
      accessorKey: "description",
      cell: ({ row }) => (
        <span className="text-tertiary-200">{row.original.description}</span>
      ),
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <StatusSwitch id={row.original.id} status={row.original.status} />
      ),
      enableSorting: false,
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction role={row.original} />,
      enableSorting: false,
    },
  ]
}
