// features/campaign/schema/campaign-product-schema.ts
import { z } from "zod"

export const CampaignProductSchema = z.object({
  campaignId: z.string().uuid(),
  productVariantId: z.string().uuid({
    message: "Please select a product variant",
  }),
  priority: z.coerce.number().int().min(1, "Priority must be at least 1"),
  maxPurchasePerUser: z.coerce
    .number()
    .int()
    .min(1, "Must allow at least 1 purchase per user"),
  vendorListing: z.object({
    salePrice: z.coerce.number().positive("Sale price must be greater than 0"),
    allocatedStock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  }),
})

export type CampaignProductSchemaType = z.infer<typeof CampaignProductSchema>
