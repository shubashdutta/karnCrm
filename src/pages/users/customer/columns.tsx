import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
// import CellAction from "./components/cell-action"
import CustomerStatusBadge from "./components/customer-status-badge"
import type { ICustomer } from "./type"

export const useCustomerColumns = (): ColumnDef<ICustomer>[] => {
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
      cell: ({ row }) => String(row.index + 1).padStart(2, "0"),
    },
    {
      header: "Customer Name",
      accessorKey: "name",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">{row.original.name}</span>
      ),
    },
    {
      header: "Email",
      accessorKey: "email",
    },
    {
      header: "Phone No.",
      accessorKey: "phoneNo",
    },
    {
      header: "Total Order",
      accessorKey: "totalOrder",
    },
    {
      header: "Total Spent",
      accessorKey: "totalSpent",
    },
    {
      id: "status",
      header: "Status",
      cell: ({ row }) => <CustomerStatusBadge status={row.original.status} />,
      enableSorting: false,
    },
    {
      header: "Created",
      accessorKey: "joinedDate",
    },
    // {
    //   id: "action",
    //   header: "Action",
    //   cell: ({ row }) => <CellAction customer={row.original} />,
    //   enableSorting: false,
    // },
  ]
}