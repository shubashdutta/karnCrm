// import { useState } from "react"
// import { useSearchParams } from "react-router-dom"
// import type { RowSelectionState } from "@tanstack/react-table"
// import { Download } from "lucide-react"
// import Breadcrumb from "@/components/shared/breadcrumb"
// import ExtendedButton from "@/components/extended-components/extended-button"
// import ListToolbar from "@/components/shared/list-toolbar"
// import TableWithPagination from "@/components/shared/table-with-pagination"
// import useDisclosure from "@/hooks/use-disclosure"
// import useSearch from "@/hooks/use-search"
// import { useExpireProductColumns } from "./columns"
// import { sampleExpireProducts } from "./data"
// import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
// import { useGetExpryProductList } from "../hooks/expiryProduct.hook"

// const breadcrumbTrail = [
//   "Home",
//   "Product Management",
//   "Product",
//   "Expire Product",
// ]

// const ExpireProduct = () => {
//   const columns = useExpireProductColumns()
//   const { data } = useGetExpryProductList()
//   console.log("🚀 ~ ExpireProduct ~ data:", data)
//   // console.log("🚀 ~ ExpireProduct ~ columns:", columns)
//   const { search, handleSearch } = useSearch()
//   const [searchParams, setSearchParams] = useSearchParams()
//   const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
//   const bulkAction = useDisclosure()

//   const products = sampleExpireProducts
//   const isLoading = false
//   const selectedIds = Object.keys(rowSelection)
//   const order = searchParams.get("order") ?? ""

//   const handleSort = (value: "asc" | "desc") => {
//     const updated = new URLSearchParams(searchParams)
//     updated.set("order", value)
//     setSearchParams(updated)
//   }

//   return (
//     <div className="space-y-4">
//       <Breadcrumb trail={breadcrumbTrail} title="Expire Product" />

//       <ListToolbar
//         searchValue={search}
//         onSearch={handleSearch}
//         searchPlaceholder="Search Product..."
//         sortOrder={order}
//         onSortChange={handleSort}
//         onFilter={() => undefined}
//         actions={
//           <ExtendedButton
//             variant="outline"
//             text="Export"
//             radius="medium"
//             icon={<Download className="h-3.5 w-3.5" />}
//           />
//         }
//       >
//         <SharedBulkActionMenu
//           entityLabel="product"
//           selectedIds={selectedIds}
//           isOpen={bulkAction.isOpen}
//           onOpen={bulkAction.open}
//           onClose={bulkAction.close}
//           onDelete={() => undefined}
//         />
//       </ListToolbar>

//       <TableWithPagination
//         message="No expire products found"
//         data={products}
//         isLoading={isLoading}
//         columns={columns}
//         getRowId={(row) => row.id}
//         rowSelection={rowSelection}
//         onRowSelectionChange={setRowSelection}
//       />
//     </div>
//   )
// }

// export default ExpireProduct

import { useMemo, useState } from "react"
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
import type { IExpireProduct } from "./type"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import { useGetExpryProductList } from "../hooks/expiryProduct.hook"

const breadcrumbTrail = [
  "Home",
  "Product Management",
  "Product",
  "Expire Product",
]

interface ExpiryApiRecord {
  id: string
  name: string
  category?: { id: string; name: string } | null
  availableQuantity?: number
  totalQuantity?: number
  created_at?: string
  remainingDays?: number
  expiryStatus?: string
}

const formatCreatedDate = (rawDate?: string): string => {
  if (!rawDate) return "-"
  const parsed = new Date(rawDate)
  if (Number.isNaN(parsed.getTime())) return rawDate
  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

const normalizeStatus = (rawStatus?: string): IExpireProduct["status"] => {
  const normalized = (rawStatus ?? "").trim().toLowerCase()
  if (
    normalized === "safe" ||
    normalized === "expiring soon" ||
    normalized === "critical" ||
    normalized === "expired"
  ) {
    return normalized
  }
  return "safe"
}

const ExpireProduct = () => {
  const columns = useExpireProductColumns()
  const { data, isLoading } = useGetExpryProductList()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const bulkAction = useDisclosure()

  const products: IExpireProduct[] = useMemo(() => {
    const payload = (data as any)?.data ?? data
    const records: ExpiryApiRecord[] = Array.isArray(payload?.records)
      ? payload.records
      : []
    const startNumber = Number(payload?.pagingCounter ?? 1)

    return records.map((item, idx) => {
      const status = normalizeStatus(item.expiryStatus)
      const days = item.remainingDays ?? 0

      return {
        id: item.id,
        code: String(startNumber + idx).padStart(2, "0"),
        name: item.name,
        category: item.category?.name ?? "Uncategorized",
        stockLeft: item.availableQuantity ?? item.totalQuantity ?? 0,
        createdAt: formatCreatedDate(item.created_at),
        daysLeft: status === "expired" ? "-" : `${days} Days`,
        status,
      }
    })
  }, [data])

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
        isLoading={Boolean(isLoading)}
        columns={columns}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
    </div>
  )
}

export default ExpireProduct
