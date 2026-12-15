import type { ProductFormSchemaType, ProductVariant } from "../schema"

interface ApiProductVariantAttribute {
  attributeId: string
  attributeValueId: string
  attribute: { id: string; name: string }
  attributeValue: { id: string; value: string }
}

interface ApiVendorListing {
  id: string
  sku: string
  price: string
  comparePrice: string
  stocks: {
    warehouseId?: string
    quantity: number
    damagedQuantity?: number
    reservedQuantity?: number
  }[]
}

interface ApiProductVariant {
  id: string
  barcode: string
  manufacturerSku: string
  weight: string
  varientImage: string[]
  isDefault: boolean
  attributes: ApiProductVariantAttribute[]
  vendorListings: ApiVendorListing[]
}

interface ApiProduct {
  id: string
  categoryId: string
  brandId: string
  productImage: string[]
  name: string
  slug: string
  shortDescription: string
  description: string
  isConsumable?: boolean
  expiryAt?: string | null
  featured: boolean
  hasVariants: boolean
  newArrival: boolean
  schedulePublish: string | null
  variants: ApiProductVariant[]
}

export function mapProductToFormValues(
  product: ApiProduct
): ProductFormSchemaType {
  // Attribute ids in first-seen order across all variants. This becomes
  // the "attributes" multiselect field AND fixes the ordering used to
  // compute each variant's id below — it has to stay consistent with
  // however Step2Variants' matrix-generation effect would order combos,
  // or freshly-generated ids won't match these prefilled rows and the
  // effect will treat every row as brand new (wiping sku/price/stock).
  const attributeIdOrder: string[] = []
  product.variants.forEach((variant) => {
    variant.attributes.forEach((attr) => {
      if (!attributeIdOrder.includes(attr.attributeId)) {
        attributeIdOrder.push(attr.attributeId)
      }
    })
  })

  // Pool and active start identical on edit. The API only ever knew about
  // values that made it into an actual variant — there's no way to recover
  // "pooled but never checked" values from a saved product. The user can
  // re-expand the pool manually via the top pickers if they want more
  // options available to check.
  const attributeValuePool: Record<string, string[]> = {}
  const attributeValueActive: Record<string, string[]> = {}

  product.variants.forEach((variant) => {
    variant.attributes.forEach((attr) => {
      const pool = attributeValuePool[attr.attributeId] ?? []
      if (!pool.includes(attr.attributeValueId)) {
        attributeValuePool[attr.attributeId] = [...pool, attr.attributeValueId]
      }
      const active = attributeValueActive[attr.attributeId] ?? []
      if (!active.includes(attr.attributeValueId)) {
        attributeValueActive[attr.attributeId] = [
          ...active,
          attr.attributeValueId,
        ]
      }
    })
  })

  const variants: ProductVariant[] = product.variants.map((variant) => {
    const orderedAttrs = [...variant.attributes].sort(
      (a, b) =>
        attributeIdOrder.indexOf(a.attributeId) -
        attributeIdOrder.indexOf(b.attributeId)
    )

    const id = orderedAttrs.map((a) => a.attributeValueId).join("-")
    const label = orderedAttrs.map((a) => a.attributeValue.value).join(" / ")

    const vendorListing = variant.vendorListings[0]
    const stock = vendorListing?.stocks?.[0]?.quantity ?? 0

    return {
      id,
      label,
      attributes: orderedAttrs.map((a) => ({
        attributeId: a.attributeId,
        attributeValueId: a.attributeValueId,
      })),
      sku: vendorListing?.sku ?? variant.manufacturerSku ?? variant.barcode,
      price: vendorListing ? Number(vendorListing.price) : 0,
      stock,
      // Not recoverable — see note above buildProductPayload.
      alertStock: 5,
    }
  })

  return {
    productName: product.name,
    categoryId: product.categoryId,
    brandId: product.brandId,
    productImage: product.productImage,
    shortDescription: product.shortDescription,
    description: product.description,
    isConsumable: product.isConsumable ?? false,
    expiryAt: product.expiryAt ? product.expiryAt.slice(0, 10) : "",
    warehouseId:
      product.variants
        .map((variant) => variant.vendorListings[0]?.stocks?.[0]?.warehouseId)
        .find((warehouseId): warehouseId is string => Boolean(warehouseId)) ??
      "",

    attributes: attributeIdOrder,
    hasVariants: product.hasVariants,
    variants,
    attributeValuePool,
    attributeValueActive,

    // Not present in this response — defaulting so the form has valid
    // values to show. Confirm whether these live elsewhere.
    lowStockAlert: 10,
    weight: product.variants[0]?.weight
      ? Number(product.variants[0].weight)
      : undefined,
    shippingClass: "",
    length: undefined,
    width: undefined,
    height: undefined,
    returnPeriod: "7 Days",
    warrantyPeriod: "1 Year",

    slug: product.slug,
    metaTitle: "",
    metaDescription: "",
    featured: product.featured,
    newArrival: product.newArrival,
    schedulePublish: product.schedulePublish ?? undefined,
  }
}
