import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import TableWithPagination from "@/components/shared/table-with-pagination"
import ListToolbar from "@/components/shared/list-toolbar"
import Breadcrumb from "@/components/shared/breadcrumb"
import useSearch from "@/hooks/use-search"
import useDisclosure from "@/hooks/use-disclosure"
import { useUserColumns } from "./columns"
import BulkActionMenu from "./components/bulk-action-menu"
import AddUser from "./components/add-user"
import type { IUser } from "./type"
// import useGetUsers from "./hooks/use-get-users"

const breadcrumbTrail = ["Home", "Users", "Manage Users"]

const sampleUsers: IUser[] = [
  {
    id: "1",
    businessName: "Sunita Karma",
    email: "sunitak12@gmail.com",
    phoneNo: "+977 9812345678",
    department: "Finance Department",
    departmentId: "d1",
    role: "Manager",
    joinedDate: "July 14, 2026",
    isActive: true,
  },
  {
    id: "2",
    businessName: "Aarav Patel",
    email: "codpayment@example.com",
    phoneNo: "+977 9812345679",
    department: "Product Department",
    departmentId: "d2",
    role: "Manager",
    joinedDate: "August 23, 2026",
    isActive: true,
  },
  {
    id: "3",
    businessName: "Maya Singh",
    email: "esewa.support@example.com",
    phoneNo: "+977 9812345680",
    department: "Product Department",
    departmentId: "d2",
    role: "Document Handler",
    joinedDate: "September 5, 2026",
    isActive: false,
  },
]

const ManageUsers = () => {
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const addModal = useDisclosure()

  const columns = useUserColumns()

  // const { users, paginationData, isLoading } = useGetUsers()
  const users = sampleUsers
  const isLoading = false
  const paginationData = {
    totalRecords: sampleUsers.length,
    currentPage: "1",
    totalPages: 1,
  }

  const order = searchParams.get("order") ?? ""
  const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb
        trail={breadcrumbTrail}
        title="Manage Users"
        className="mb-2"
      />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search User..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add User"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={addModal.open}
          />
        }
      >
        <BulkActionMenu
          selectedIds={selectedIds}
          users={users}
          onDeleted={() => setRowSelection({})}
        />
      </ListToolbar>

      <TableWithPagination
        message="No users found"
        data={users}
        isLoading={isLoading}
        columns={columns}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        paginationData={paginationData}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add User"
      >
        <AddUser onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default ManageUsers
