import type { ICategory } from "../category/type"
import type { IBrand } from "../brand/type"

export interface IProduct {
  id: string
  productCode: string
  categoryId: string
  brandId: string
  productImage: any[]
  name: string
  slug: string
  shortDescription: string
  description: string
  isConsumable?: boolean
  expiryAt?: string | null
  featured: boolean
  hasVariants: boolean
  newArrival: boolean
  schedulePublish: any
  status: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  category: ICategory
  brand: IBrand
  variants: IVariant[]
}
export interface IVariant {
  id: string
  barcode: any
  manufacturerSku: string
  weight: string
  varientImage: any[]
  isDefault: boolean
  attributes: any[]
  vendorListings: VendorListing[]
}

export interface VendorListing {
  id: string
  sku: string
  price: string
  comparePrice: string
  stocks: Stock[]
}

export interface Stock {
  warehouseId?: string
  quantity: number
  damagedQuantity?: number
  reservedQuantity?: number
}

export type ProductStatusField = "isPublished" | "isFeatured" | "isTodaysDeal"
