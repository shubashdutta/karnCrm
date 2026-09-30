import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import Breadcrumb from "@/components/shared/breadcrumb"
import ExtendedButton from "@/components/extended-components/extended-button"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ListToolbar from "@/components/shared/list-toolbar"
import TableWithPagination from "@/components/shared/table-with-pagination"
import useDisclosure from "@/hooks/use-disclosure"
import useSearch from "@/hooks/use-search"
import AddRider from "./components/add-rider"
import { useDeliveryRiderColumns } from "./columns"
import { sampleDeliveryRiders } from "./data"

const breadcrumbTrail = ["Home", "Users", "Delivery Riders"]

const DeliveryRider = () => {
  const addModal = useDisclosure()
  const columns = useDeliveryRiderColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const riders = sampleDeliveryRiders
  const isLoading = false

  const order = searchParams.get("order") ?? ""

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Rider List" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Rider..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Rider"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={addModal.open}
          />
        }
      />

      <TableWithPagination
        message="No riders found"
        data={riders}
        isLoading={isLoading}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add Rider"
      >
        <AddRider onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default DeliveryRider