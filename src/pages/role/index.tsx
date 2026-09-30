import { Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import TableWithPagination from "@/components/shared/table-with-pagination"
import ListToolbar from "@/components/shared/list-toolbar"
import Breadcrumb from "@/components/shared/breadcrumb"
import useDisclosure from "@/hooks/use-disclosure"
import useSearch from "@/hooks/use-search"
import { useRoleColumns } from "./columns"
import AddRole from "./components/add-role"
import type { IRole } from "./type"
import { useState } from "react"
import type { RowSelectionState } from "@tanstack/react-table"
// import useGetRoles from "./hooks/use-get-roles"

const breadcrumbTrail = ["Home", "Settings", "Role"]

const sampleRoles: IRole[] = [
  {
    id: "role-admin",
    name: "Admin",
    description: "Admin are the one who have all permission",
    status: "ACTIVE",
  },
  {
    id: "role-manager",
    name: "Manager",
    description: "Main Manager",
    status: "ACTIVE",
  },
  {
    id: "role-product-manager",
    name: "Product Manager",
    description: "Product related",
    status: "ACTIVE",
  },
  {
    id: "role-ticket-manager",
    name: "Ticket Manager",
    description: "Customer Problem",
    status: "ACTIVE",
  },
  {
    id: "role-customer-support",
    name: "Customer Support",
    description: "Call Message Support",
    status: "ACTIVE",
  },
]

const Role = () => {
  const addModal = useDisclosure()
  const columns = useRoleColumns()
  const { search, handleSearch } = useSearch()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // const { roles, paginationData, isLoading } = useGetRoles()
  const roles = sampleRoles
  const isLoading = false

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Role" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Role..."
        showFilter={false}
        actions={
          <ExtendedButton
            text="Add Role"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={addModal.open}
          />
        }
      />

      <TableWithPagination
        message="No roles found"
        data={roles}
        isLoading={isLoading}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add Role"
      >
        <AddRole onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default Role
