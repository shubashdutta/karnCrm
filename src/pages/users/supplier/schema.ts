import { z } from "zod"
import { validators } from "@/utils/schema"

export const SupplierBasicInfoSchema = z.object({
  companyName: validators.requiredString("Company Name"),
  businessRegistrationNumber: validators.required(
    "Business Registration Number"
  ),
  contactPerson: validators.requiredString("Contact Person"),
  designation: validators.required("Designation"),
  phoneNumber: validators.required("Phone Number"),
  telephoneNumber: validators.required("Telephone Number"),
  email: validators.email("Email"),
  website: validators.required("Website"),
  businessLogo: validators.image("Business Logo"),
  businessDocuments: z
    .array(z.union([z.instanceof(File), z.string()]))
    .min(1, { message: "At least one business document is required." }),
})

export const SupplierBusinessInfoSchema = z.object({
  categories: z
    .array(z.string())
    .min(1, { message: "Select at least one category." }),
  brands: z.array(z.string()).min(1, { message: "Select at least one brand." }),
  preferredCurrency: validators.required("Preferred Currency"),
  paymentTerms: validators.required("Payment Terms"),
  averageDeliveryTime: validators.required("Average Delivery Time"),
})

export const SupplierFormSchema = SupplierBasicInfoSchema.merge(
  SupplierBusinessInfoSchema
)

export type SupplierFormSchemaType = z.infer<typeof SupplierFormSchema>

export const SUPPLIER_STEP_FIELDS: Record<
  1 | 2,
  (keyof SupplierFormSchemaType)[]
> = {
  1: Object.keys(SupplierBasicInfoSchema.shape) as (keyof SupplierFormSchemaType)[],
  2: Object.keys(
    SupplierBusinessInfoSchema.shape
  ) as (keyof SupplierFormSchemaType)[],
}
