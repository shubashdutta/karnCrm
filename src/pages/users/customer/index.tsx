// eslint-disable-next-line @typescript-eslint/ban-ts-comment
//@ts-ignore
// import { useState } from "react"
import { useSearchParams } from "react-router-dom"
// import type { RowSelectionState } from "@tanstack/react-table"
// import { Plus } from "lucide-react"
import Breadcrumb from "@/components/shared/breadcrumb"
// import ExtendedButton from "@/components/extended-components/extended-button"
// import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ListToolbar from "@/components/shared/list-toolbar"
// import TableWithPagination from "@/components/shared/table-with-pagination"
// import useDisclosure from "@/hooks/use-disclosure"
import useSearch from "@/hooks/use-search"
// import { useCustomerColumns } from "./columns"
// import AddCustomer from "./components/add-customer"
// import useGetCustomers from "./hooks/use-get-customers"

const breadcrumbTrail = ["Home", "Users", "Customers"]

const Customer = () => {
  // const addModal = useDisclosure()
  // const columns = useCustomerColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  // const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  // const { data, isLoading } = useGetCustomers()
  // console.log("customers", data)

  const order = searchParams.get("order") ?? ""

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Customer Table" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Customer..."
        sortOrder={order}
        onSortChange={handleSort}
        // actions={
        //   <ExtendedButton
        //     text="Add Customer"
        //     radius="medium"
        //     icon={<Plus className="h-3.5 w-3.5" />}
        //     onClick={addModal.open}
        //   />
        // }
      />

      {/* <TableWithPagination
        message="No customers found"
        data={customers}
        isLoading={isLoading}
        columns={columns}
        paginationData={paginationData}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      /> */}

      {/* <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add Customer"
      >
        <AddCustomer onClose={addModal.close} />
      </ExtendedDialog> */}
    </div>
  )
}

export default Customer
