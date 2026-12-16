import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import TableWithPagination from "@/components/shared/table-with-pagination"
import ListToolbar from "@/components/shared/list-toolbar"
import Breadcrumb from "@/components/shared/breadcrumb"
import useSearch from "@/hooks/use-search"
import { useVendorColumns } from "./columns"
import BulkActionMenu from "./components/bulk-action-menu"
import useDisclosure from "@/hooks/use-disclosure"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import AddVendor from "./components/add-vendor"
import useGetVendors from "./hooks/use-get-vendors"

const breadcrumbTrail = ["Home", "Users", "Vendors"]

const Vendor = () => {
  const addModal = useDisclosure()
  const columns = useVendorColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { vendors, isLoading } = useGetVendors()
  console.log("🚀 ~ Vendor ~ vendors:", vendors)
  // const vendors = sampleVendors
  // const isLoading = false

  const order = searchParams.get("order") ?? ""
  const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Vendor List" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Product..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Vendor"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={addModal.open}
          />
        }
      >
        <BulkActionMenu
          selectedIds={selectedIds}
          onDeleted={() => setRowSelection({})}
        />
      </ListToolbar>

      <TableWithPagination
        message="No vendors found"
        //@ts-ignore
        data={vendors?.records ?? []}
        isLoading={isLoading}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add Vendors"
      >
        <AddVendor onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default Vendor
