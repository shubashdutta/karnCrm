import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import TableWithPagination from "@/components/shared/table-with-pagination"
import ListToolbar from "@/components/shared/list-toolbar"
import Breadcrumb from "@/components/shared/breadcrumb"
import useSearch from "@/hooks/use-search"
import { PATH } from "@/constant/path"
import { useSupplierColumns } from "./columns"
import BulkActionMenu from "./components/bulk-action-menu"
import useGetSuppliers from "./hooks/use-get-suppliers"

const breadcrumbTrail = ["Home", "Users", "Suppliers"]

const Supplier = () => {
  const navigate = useNavigate()
  const columns = useSupplierColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { suppliers, paginationData, isLoading } = useGetSuppliers()

  const order = searchParams.get("order") ?? ""
  const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Suppliers" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Product..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Suppliers"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={() => navigate(PATH.users.addSupplier)}
          />
        }
      >
        <BulkActionMenu
          selectedIds={selectedIds}
          onDeleted={() => setRowSelection({})}
        />
      </ListToolbar>

      <TableWithPagination
        message="No suppliers found"
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        data={suppliers}
        isLoading={isLoading}
        columns={columns}
        paginationData={paginationData}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
    </div>
  )
}

export default Supplier
