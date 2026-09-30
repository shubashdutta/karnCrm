import { Download } from "lucide-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import useDisclosure from "@/hooks/use-disclosure"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import useDeleteProduct from "../hooks/use-delete-product"
import type { IProduct } from "../type"

const exportToCsv = (products: IProduct[]) => {
  const header = [
    "Code",
    "Name",
    "Brand",
    "Owner",
    "Category",
    "Price",
    "Sales",
  ]
  const rows = products.map((product) => [
    product.productCode,
    product.name,
    product.brand,
    product.brand,
    product.category,
    product.shortDescription,
    product.variants[0]?.vendorListings[0]?.price,
  ])

  const csvContent = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = "products.csv"
  link.click()
  URL.revokeObjectURL(url)
}

const BulkActionMenu = ({
  selectedIds,
  products,
  onDeleted,
}: {
  selectedIds: string[]
  products: IProduct[]
  onDeleted: () => void
}) => {
  const { isOpen, open, close } = useDisclosure()
  const { deleteProduct, isPending } = useDeleteProduct({
    onSuccess: onDeleted,
  })

  const hasSelection = selectedIds.length > 0
  const selectedProducts = products.filter((product) =>
    selectedIds.includes(product.id)
  )

  return (
    <SharedBulkActionMenu
      entityLabel="product"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteProduct(selectedIds)}
      isDeleting={isPending}
    >
      <DropdownMenuItem
        className="cursor-pointer gap-2 py-2"
        onClick={() => exportToCsv(hasSelection ? selectedProducts : products)}
      >
        <Download className="h-4 w-4" />
        Export {hasSelection ? "Selected" : "All"}
      </DropdownMenuItem>
    </SharedBulkActionMenu>
  )
}

export default BulkActionMenu
