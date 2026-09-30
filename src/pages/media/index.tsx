import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import TableWithPagination from "@/components/shared/table-with-pagination"
import ListToolbar from "@/components/shared/list-toolbar"
import Breadcrumb from "@/components/shared/breadcrumb"
import useDisclosure from "@/hooks/use-disclosure"
import useSearch from "@/hooks/use-search"
import { useColumns } from "./columns"
import AddMedia from "./components/add-media"
import useGetMedias from "./hooks/use-get-media"

const breadcrumbTrail = ["Home", "Product Management", "Media"]

const Media = () => {
  const addModal = useDisclosure()
  const columns = useColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { data, isLoading } = useGetMedias()

  const order = searchParams.get("order") ?? ""
  // const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Media" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Media..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Media"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={addModal.open}
          />
        }
      ></ListToolbar>

      <TableWithPagination
        message="No Medias found"
        data={data?.records ?? []}
        isLoading={isLoading}
        columns={columns}
        paginationData={data}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add Media"
      >
        <AddMedia onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default Media
