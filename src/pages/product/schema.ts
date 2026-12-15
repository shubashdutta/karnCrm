import { z } from "zod"

const VariantSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  varientImage: z.array(z.string()).optional(),
  label: z.string(),
  attributes: z.array(
    z.object({
      attributeId: z.string(),
      attributeValueId: z.string(),
    })
  ),
  sku: z.string().min(1, "SKU is required"),
  price: z.number().min(0),
  stock: z.number().min(0),
  alertStock: z.number().min(0),
})

export const ProductFormSchema = z.object({
  // Step 1 — Basic info
  // productName: z.string(),
  // categoryId: z.string(),
  // brandId: z.string(),
  // productImage: z.array(z.union([z.instanceof(File), z.string()])),
  // shortDescription: z.string(),
  // description: z.string(),
  productName: z.string().min(1, "Product name is required"),
  categoryId: z.string().min(1, "Category is required"),
  brandId: z.string().min(1, "Brand is required"),
  productImage: z
    .array(z.union([z.instanceof(File), z.string()]))
    .min(1, "At least one product image is required"),
  shortDescription: z.string().min(1, "Short description is required"),
  description: z.string().min(1, "Description is required"),
  isConsumable: z.boolean(),
  expiryAt: z.string().optional(),

  // Step 2 — Attributes & variants
  attributes: z.any(),
  //  z.array(
  //   z.object(
  //     {
  //     attributeId: z.string(),
  //     attributeValueIds: z.array(z.string()),
  //   }
  // )
  // ),
  hasVariants: z.boolean(),
  variants: z.array(VariantSchema),
  warehouseId: z.string().min(1, "Warehouse is required"),

  attributeValuePool: z.record(z.string(), z.array(z.string())).optional(),
  attributeValueActive: z.record(z.string(), z.array(z.string())).optional(),

  // Step 3 — Inventory & shipping
  lowStockAlert: z.any(),
  weight: z
    .union([z.number(), z.string()])
    .optional()
    .refine(
      (val) => {
        if (val === undefined || val === "") return false
        const num = Number(val)
        return !Number.isNaN(num) && num >= 0
      },
      { message: "Weight is required" }
    ),
  shippingClass: z.string().min(1, "Shipping class is required"),
  length: z
    .union([z.number(), z.string()])
    .optional()
    .refine(
      (val) =>
        val === undefined ||
        val === "" ||
        (!Number.isNaN(Number(val)) && Number(val) >= 0),
      { message: "Length must be 0 or greater" }
    ),
  width: z
    .union([z.number(), z.string()])
    .optional()
    .refine(
      (val) =>
        val === undefined ||
        val === "" ||
        (!Number.isNaN(Number(val)) && Number(val) >= 0),
      { message: "Width must be 0 or greater" }
    ),
  height: z
    .union([z.number(), z.string()])
    .optional()
    .refine(
      (val) =>
        val === undefined ||
        val === "" ||
        (!Number.isNaN(Number(val)) && Number(val) >= 0),
      { message: "Height must be 0 or greater" }
    ),
  returnPeriod: z.string().min(1),
  warrantyPeriod: z.string().min(1),

  // Step 4 — SEO & visibility
  slug: z.string().min(1, "URL slug is required"),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  featured: z.boolean(),
  newArrival: z.boolean(),
  schedulePublish: z.string().optional(),
})

export type ProductFormSchemaType = z.infer<typeof ProductFormSchema>
export type ProductVariant = z.infer<typeof VariantSchema>

export const ProductVariantSchema = VariantSchema
export type ProductVariantSchemaType = z.infer<typeof ProductVariantSchema>

export const EditProductBasicInfoSchema = z.object({
  categoryId: z.string().min(1, "Category is required"),
  brandId: z.string().min(1, "Brand is required"),
  productImage: z.array(z.string()).default([]),
  productName: z.string().min(1, "Product name is required").max(100),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().min(1, "Description is required").max(1000),
  shortDescription: z.string().max(200),
  featured: z.boolean().optional().default(false),
  newArrival: z.boolean().optional().default(false),
})
export type EditProductBasicInfoSchemaType = z.infer<
  typeof EditProductBasicInfoSchema
>

export const EditProductVariantSchema = z.object({
  // productId: z.string().min(1),
  barcode: z.string().min(1, "Barcode is required"),
  manufacturerSku: z.string().min(1, "Manufacturer SKU is required"),
  weight: z.coerce.number().min(0, "Weight must be positive"),
  variantImage: z.array(z.string()).default([]),
  isDefault: z.boolean().optional().default(false),
})

export const EditProductVariantsSchema = z.object({
  variants: z.array(EditProductVariantSchema),
})

export type EditProductVariantSchemaType = z.infer<
  typeof EditProductVariantSchema
>
export type EditProductVariantsSchemaType = z.infer<
  typeof EditProductVariantsSchema
>
