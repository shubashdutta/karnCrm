import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import CellAction from "./components/cell-action"
import type { ISupplier } from "./type"

export const useSupplierColumns = (): ColumnDef<ISupplier>[] => {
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
      header: "Supplier",
      accessorKey: "companyName",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.companyName}
        </span>
      ),
    },
    {
      header: "Code",
      accessorKey: "code",
    },
    {
      header: "Contact Person",
      accessorKey: "contactPerson",
      cell: ({ row }) => (
        <div>
          <p className="font-medium text-tertiary-100">
            {row.original.contactPerson}
          </p>
          <p className="text-xs text-tertiary-300">{row.original.email}</p>
        </div>
      ),
    },
    {
      header: "Phone No.",
      accessorKey: "phoneNo",
    },
    {
      header: "Categories",
      accessorKey: "category",
    },
    {
      header: "No. of Products",
      accessorKey: "productCount",
    },
    {
      header: "Last Purchase",
      accessorKey: "lastPurchaseDate",
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction supplier={row.original} />,
      enableSorting: false,
    },
  ]
}
