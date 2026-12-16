import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import CellAction from "./components/cell-action"
import VendorStatusBadge from "./components/vendor-status-badge"
import { formatDateTimeToShort } from "@/utils/format-date"
import type { IVendor } from "./type"

export const useVendorColumns = (): ColumnDef<IVendor>[] => {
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
      header: "Vendor Name",
      accessorKey: "businessName",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.businessName}
        </span>
      ),
    },
    {
      header: "Email",
      accessorKey: "businessEmail",
    },
    {
      header: "Phone No.",
      accessorKey: "businessPhone",
    },
    {
      header: "Category",
      accessorKey: "category",
    },
    {
      header: "Location",
      accessorKey: "address",
    },
    {
      header: "Joined Date",
      accessorKey: "createdAt",
      cell: ({ row }) => {
        const date = row.original.createdAt ?? row.original.joinedDate
        return date ? formatDateTimeToShort(date) : "-"
      },
    },
    {
      id: "status",
      header: "Status",
      cell: ({ row }) => <VendorStatusBadge status={row.original.status} />,
      enableSorting: false,
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction vendor={row.original} />,
      enableSorting: false,
    },
  ]
}
