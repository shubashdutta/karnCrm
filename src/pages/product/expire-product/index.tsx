import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Download } from "lucide-react"
import Breadcrumb from "@/components/shared/breadcrumb"
import ExtendedButton from "@/components/extended-components/extended-button"
import ListToolbar from "@/components/shared/list-toolbar"
import TableWithPagination from "@/components/shared/table-with-pagination"
import useDisclosure from "@/hooks/use-disclosure"
import useSearch from "@/hooks/use-search"
import { useExpireProductColumns } from "./columns"
import { sampleExpireProducts } from "./data"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"

const breadcrumbTrail = [
  "Home",
  "Product Management",
  "Product",
  "Expire Product",
]

const ExpireProduct = () => {
  const columns = useExpireProductColumns()
  // console.log("🚀 ~ ExpireProduct ~ columns:", columns)
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const bulkAction = useDisclosure()

  const products = sampleExpireProducts
  const isLoading = false
  const selectedIds = Object.keys(rowSelection)
  const order = searchParams.get("order") ?? ""

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Expire Product" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Product..."
        sortOrder={order}
        onSortChange={handleSort}
        onFilter={() => undefined}
        actions={
          <ExtendedButton
            variant="outline"
            text="Export"
            radius="medium"
            icon={<Download className="h-3.5 w-3.5" />}
          />
        }
      >
        <SharedBulkActionMenu
          entityLabel="product"
          selectedIds={selectedIds}
          isOpen={bulkAction.isOpen}
          onOpen={bulkAction.open}
          onClose={bulkAction.close}
          onDelete={() => undefined}
        />
      </ListToolbar>

      <TableWithPagination
        message="No expire products found"
        data={products}
        isLoading={isLoading}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
    </div>
  )
}

export default ExpireProduct
