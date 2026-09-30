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
import { useAttributeColumns } from "./columns"
import BulkActionMenu from "./components/bulk-action-menu"
import AttributeName from "./components/attribute"
import useGetAttributes from "./hooks/use-get-attributes"
// import useGetAttributes from "./hooks/use-get-attributes"

const breadcrumbTrail = ["Home", "Product Management", "Attributes"]

// const toOptions = (prefix: string, values: string[]) =>
//   values.map((value, index) => ({ id: `${prefix}-${index}`, value }))

// const sampleAttributes: IAttribute[] = [
//   {
//     id: "attr-size",
//     name: "Size",
//     options: toOptions("size", [
//       "XS",
//       "S",
//       "M",
//       "L",
//       "XL",
//       "2XL",
//       "3XL",
//       "4XL",
//     ]),
//   },
//   {
//     id: "attr-color",
//     name: "Color",
//     options: [
//       { id: "color-red", value: "Red", code: "#EF4444" },
//       { id: "color-pink", value: "Pink", code: "#EC4899" },
//       { id: "color-blue", value: "Blue", code: "#3B82F6" },
//       { id: "color-green", value: "Green", code: "#22C55E" },
//       { id: "color-brown", value: "Brown", code: "#92400E" },
//       { id: "color-black", value: "Black", code: "#111827" },
//     ],
//   },
//   {
//     id: "attr-shape",
//     name: "Shape",
//     options: toOptions("shape", ["Circle", "Rectangle", "Square"]),
//   },
//   {
//     id: "attr-weight",
//     name: "Weight",
//     options: toOptions("weight", ["1kg", "2kg", "3kg", "4kg", "5kg"]),
//   },
//   {
//     id: "attr-length",
//     name: "Length",
//     options: toOptions("length", ["1m", "2m", "3m", "4m", "5m"]),
//   },
// ]

const Attribute = () => {
  const addModal = useDisclosure()
  const columns = useAttributeColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { attributes, isLoading } = useGetAttributes()
  // const attributes = sampleAttributes
  // const isLoading = false

  const attribute = attributes || []

  const order = searchParams.get("order") ?? ""
  const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="Attributes" />

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Product..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Attributes"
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
        message="No attributes found"
        data={attribute}
        isLoading={isLoading}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add New Attributes"
      >
        <AttributeName onClose={addModal.close} />
      </ExtendedDialog>
    </div>
  )
}

export default Attribute
