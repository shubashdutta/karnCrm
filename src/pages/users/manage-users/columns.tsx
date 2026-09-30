import type { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import CellAction from "./components/cell-action";
import type { IUser } from "./type";

export const useUserColumns = (): ColumnDef<IUser>[] => {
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
      header: "Business Name",
      accessorKey: "businessName",
      cell: ({ row }) => (
        <span className="font-medium text-tertiary-100">
          {row.original.businessName}
        </span>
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
      header: "Department",
      accessorKey: "department",
    },
    {
      header: "Role",
      accessorKey: "role",
    },
    {
      header: "Joined Date",
      accessorKey: "joinedDate",
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction user={row.original} />,
      enableSorting: false,
    },
  ];
};
