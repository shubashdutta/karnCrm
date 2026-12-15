import type { ColumnDef } from "@tanstack/react-table"
import { ImageIcon, Star } from "lucide-react"
import { Link } from "react-router-dom"
import { Checkbox } from "@/components/ui/checkbox"
import CellAction from "./components/cell-action"
import StatusSwitch from "./components/status-switch"
import type { IProduct } from "./type"

export const useProductColumns = (): ColumnDef<IProduct>[] => {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={
            table.getIsSomePageRowsSelected() &&
            !table.getIsAllPageRowsSelected()
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
    },
    {
      header: "ID",
      accessorKey: "productCode",
      cell: ({ row }) => (
        <span className="text-tertiary-200">{row.original.productCode}</span>
      ),
    },
    {
      header: "Name/Brand",
      accessorKey: "name",
      cell: ({ row }) => {
        const productImage = row.original.productImage?.[0]

        return (
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
              {productImage ? (
                <img
                  src={productImage}
                  alt={row.original.name || "Product"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ImageIcon className="h-4 w-4 text-tertiary-300" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium text-tertiary-200">
                {row.original.name}
              </p>
              <p className="text-primary-400">{row.original.brand?.name}</p>
            </div>
          </div>
        )
      },
    },
    {
      header: "Owner/Category",
      accessorKey: "owner",
      cell: ({ row }) => (
        <div>
          <p className="text-primary-400">Owner Name</p>
          <p className="text-tertiary-200">{row.original.category?.name}</p>
        </div>
      ),
    },
    {
      header: "Ratings",
      accessorKey: "rating",
      cell: () => (
        <div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-3.5 w-3.5 ${
                  index < 4
                    ? "fill-[#DFB300] text-[#DFB300]"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
            <span className="ml-1 text-tertiary-100">Review Count </span>
          </div>
          <p className="text-tertiary-200">5 out of 5.0</p>
          <p className="text-tertiary-300">ReviewCount reviews</p>
        </div>
      ),
    },
    {
      header: "Price Details",
      accessorKey: "price",
      cell: ({ row }) => {
        const variant = row.original.variants?.[0]
        const vendorListing = variant?.vendorListings?.[0]
        const parsedPrice = Number.parseFloat(vendorListing?.price ?? "0")
        const parsedComparePrice = Number.parseFloat(
          vendorListing?.comparePrice ?? "0"
        )
        const price = Number.isFinite(parsedPrice) ? parsedPrice : 0
        const comparePrice = Number.isFinite(parsedComparePrice)
          ? parsedComparePrice
          : 0
        const discount =
          comparePrice > 0
            ? Math.round(((comparePrice - price) / comparePrice) * 100)
            : 0

        return (
          <div className="space-y-1 pl-2">
            <div className="flex flex-col border-l-2 border-primary-400 pl-2 text-tertiary-300">
              <p>Price </p>
              <span className="font-semibold text-tertiary-100">
                NPR. {price}
              </span>
            </div>
            {comparePrice > 0 ? (
              <div className="border-l-2 border-destructive pl-2 text-tertiary-300">
                Discount{" "}
                <span className="font-semibold text-[#DFB300]">
                  {discount}%
                </span>
              </div>
            ) : null}
          </div>
        )
      },
    },
    {
      header: "INFO",
      accessorKey: "numberOfSale",
      cell: () => (
        <div>
          <p className="text-tertiary-300">Number of Sale</p>
          <p className="font-semibold text-tertiary-100">Numbers Sold</p>
          <Link to="#" className="text-[#3554D1] hover:underline">
            View Stock
          </Link>
        </div>
      ),
    },
    {
      header: "Published",
      accessorKey: "isPublished",
      cell: ({ row }) => (
        <StatusSwitch id={row.original.id} field="isPublished" checked={true} />
      ),
    },
    {
      header: "Featured",
      accessorKey: "isFeatured",
      cell: ({ row }) => (
        <StatusSwitch
          id={row.original.id}
          field="isFeatured"
          checked={row.original.featured}
        />
      ),
    },
    {
      header: "Todays Deal",
      accessorKey: "isTodaysDeal",
      cell: ({ row }) => (
        <StatusSwitch
          id={row.original.id}
          field="isTodaysDeal"
          checked={row.original.newArrival}
        />
      ),
    },
    {
      id: "action",
      header: "Action",
      cell: ({ row }) => <CellAction product={row.original} />,
      enableSorting: false,
    },
  ]
}
