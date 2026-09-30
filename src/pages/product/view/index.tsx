//@ts-nocheck
import { useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ImageIcon, CheckCircle2, XCircle } from "lucide-react"
import useGetProductDetail from "../hooks/use-get-product-detail"

const ViewProduct = () => {
  const { product, isLoading } = useGetProductDetail()
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null
  )

  // Determine active/default variant
  const activeVariant =
    product?.variants?.find((v) => v.id === selectedVariantId) ||
    product?.variants?.find((v) => v.isDefault) ||
    product?.variants?.[0]

  const displayPrice = activeVariant?.price
  const mainImage = product?.productImage?.[0]

  return (
    <div className="space-y-6 p-4">
      {/* Back Navigation */}
      <Link
        to="/products"
        className="flex w-fit items-center gap-1 text-sm text-tertiary-300 transition-colors hover:text-tertiary-100"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to All Products
      </Link>

      <div className="space-y-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        {isLoading ? (
          <p className="animate-pulse text-sm text-tertiary-300">
            Loading product details...
          </p>
        ) : product ? (
          <>
            {/* Header Section */}
            <div className="flex flex-col gap-6 sm:flex-row">
              {/* Product Image */}
              <div className="flex h-48 w-48 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-gray-50">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageIcon className="h-10 w-10 text-tertiary-300" />
                )}
              </div>

              {/* Product Main Info */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-tertiary-100">
                    {product.name}
                  </h1>
                  <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-xs text-gray-600">
                    {product.productCode}
                  </span>
                  {product.newArrival && (
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                      New Arrival
                    </span>
                  )}
                  {product.featured && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                      Featured
                    </span>
                  )}
                </div>

                {/* Brand & Category Info */}
                <div className="flex items-center gap-4 text-sm text-tertiary-300">
                  {product.brand && (
                    <div className="flex items-center gap-1.5">
                      {product.brand.logo && (
                        <img
                          src={product.brand.logo}
                          alt={product.brand.name}
                          className="h-4 w-4 rounded-full object-contain"
                        />
                      )}
                      <span className="font-medium text-primary-500">
                        {product.brand.name}
                      </span>
                    </div>
                  )}
                  <span>&middot;</span>
                  {product.category && (
                    <span className="font-medium">{product.category.name}</span>
                  )}
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-2 pt-1">
                  <p className="text-2xl font-bold text-tertiary-100">
                    NPR {displayPrice ? displayPrice.toLocaleString() : "N/A"}
                  </p>
                  {activeVariant?.compareAtPrice &&
                    activeVariant.compareAtPrice >
                      (activeVariant.price || 0) && (
                      <p className="text-sm text-gray-400 line-through">
                        NPR {activeVariant.compareAtPrice.toLocaleString()}
                      </p>
                    )}
                </div>

                {/* Status Badges */}
                <div className="flex items-center gap-2 pt-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${
                      product.status === "active"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {product.status === "active" ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {product.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2 border-t pt-4">
              <h2 className="text-base font-semibold text-tertiary-100">
                Description
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                {product.shortDescription || product.description}
              </p>
            </div>

            {/* Options Summary */}
            {product.options?.length > 0 && (
              <div className="space-y-3 border-t pt-4">
                <h2 className="text-base font-semibold text-tertiary-100">
                  Available Options
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {product.options.map((option: any) => (
                    <div key={option.id} className="rounded-lg bg-gray-50 p-3">
                      <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500 uppercase">
                        {option.name} ({option.code})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {option.values.map((val: any) => (
                          <span
                            key={val.id}
                            className="rounded-md border bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm"
                          >
                            {val.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Variants Table */}
            {product.variants?.length > 0 && (
              <div className="space-y-3 border-t pt-4">
                <h2 className="text-base font-semibold text-tertiary-100">
                  Product Variants ({product.variants.length})
                </h2>
                <div className="overflow-x-auto rounded-lg border">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b bg-gray-50 text-gray-600">
                      <tr>
                        <th className="p-3">Default</th>
                        <th className="p-3">Combination</th>
                        <th className="p-3">Price</th>
                        <th className="p-3">SKU</th>
                        <th className="p-3">Barcode</th>
                        <th className="p-3">Weight</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {product.variants.map((variant: any) => {
                        const isSelected = activeVariant?.id === variant.id
                        return (
                          <tr
                            key={variant.id}
                            onClick={() => setSelectedVariantId(variant.id)}
                            className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                              isSelected ? "bg-blue-50/50" : ""
                            }`}
                          >
                            <td className="p-3">
                              {variant.isDefault && (
                                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-800">
                                  DEFAULT
                                </span>
                              )}
                            </td>
                            <td className="p-3 font-medium text-gray-900">
                              {Object.entries(variant.selectedOptions || {})
                                .map(([k, v]) => `${k}: ${v}`)
                                .join(" | ")}
                            </td>
                            <td className="p-3 font-semibold text-gray-900">
                              NPR {variant.price}
                            </td>
                            <td className="p-3 font-mono text-gray-500">
                              {variant.manufacturerSku}
                            </td>
                            <td className="p-3 font-mono text-gray-500">
                              {variant.barcode}
                            </td>
                            <td className="p-3 text-gray-500">
                              {variant.weight} kg
                            </td>
                            <td className="p-3">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                  variant.isActive
                                    ? "bg-green-100 text-green-800"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                              >
                                {variant.isActive ? "Active" : "Inactive"}
                              </span>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-tertiary-300">Product not found.</p>
        )}
      </div>
    </div>
  )
}

export default ViewProduct
