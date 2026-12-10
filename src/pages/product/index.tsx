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
import { useProductColumns } from "./columns"
import BulkActionMenu from "./components/bulk-action-menu"
import useGetProducts from "./hooks/use-get-products"

const PRODUCT_TABS = [
  "All products",
  "Digital products",
  "Physical products",
  "Draft",
]

const breadcrumbTrail = ["Home", "Product Management", "Product", "All Product"]

const ProductList = () => {
  const navigate = useNavigate()
  const columns = useProductColumns()
  const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { products, paginationData, isLoading } = useGetProducts()
  console.log("🚀 ~ ProductList ~ paginationData:", paginationData)
  console.log("🚀 ~ ProductList ~ products:", products)
  // const sampleProducts: IProduct[] = [
  //   {
  //     id: "1",
  //     code: "P001",
  //     name: "Product 1",
  //     brand: "Brand A",
  //     image: null,
  //     owner: "Owner 1",
  //     category: "Category X",
  //     rating: 4.5,
  //     reviewCount: 10,
  //     price: 100,
  //     discountPercent: 10,
  //     numberOfSale: 50,
  //     isPublished: true,
  //     isFeatured: false,
  //     isTodaysDeal: false,
  //   },
  //   {
  //     id: "2",
  //     code: "P002",
  //     name: "Product 2",
  //     brand: "Brand B",
  //     image: null,
  //     owner: "Owner 2",
  //     category: "Category Y",
  //     rating: 3.8,
  //     reviewCount: 5,
  //     price: 150,
  //     discountPercent: 15,
  //     numberOfSale: 30,
  //     isPublished: false,
  //     isFeatured: true,
  //     isTodaysDeal: false,
  //   },
  // ]

  // const products = sampleProducts
  // const isLoading = false
  // const paginationData = {
  //   totalRecords: sampleProducts.length,
  //   currentPage: "1",
  //   totalPages: 1,
  // }

  const order = searchParams.get("order") ?? ""
  const activeTab = searchParams.get("tab") ?? PRODUCT_TABS[0]
  const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  const handleTabChange = (tab: string) => {
    const updated = new URLSearchParams(searchParams)
    updated.set("tab", tab)
    setSearchParams(updated)
  }

  return (
    <div className="space-y-4">
      <Breadcrumb trail={breadcrumbTrail} title="All Product" />

      <div className="flex flex-wrap items-center gap-6 border-b border-gray-200">
        {PRODUCT_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabChange(tab)}
            className={`cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
              activeTab === tab
                ? "border-primary-400 font-normal text-primary-400"
                : "border-transparent text-tertiary-300 hover:text-tertiary-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <ListToolbar
        searchValue={search}
        onSearch={handleSearch}
        searchPlaceholder="Search Product..."
        sortOrder={order}
        onSortChange={handleSort}
        actions={
          <ExtendedButton
            text="Add Product"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
            onClick={() => navigate(PATH.product.addProduct)}
          />
        }
      >
        <BulkActionMenu
          selectedIds={selectedIds}
          products={products}
          onDeleted={() => setRowSelection({})}
        />
      </ListToolbar>

      <TableWithPagination
        message="No products found"
        data={products ?? []}
        isLoading={isLoading}
        columns={columns}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        paginationData={paginationData}
        getRowId={(row) => row.id}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
      />
    </div>
  )
}

export default ProductList
