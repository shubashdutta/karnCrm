import { z } from "zod"
import { validators } from "@/utils/schema"

const fileOrUrl = z.union([z.instanceof(File), z.string().min(1)])

export const VendorFormSchema = z.object({
  businessName: validators.requiredString("Business Name"),
  businessEmail: validators.email("Business Email"),
  businessPhone: validators.required("Business Phone"),
  category: validators.required("Category"),
  address: validators.requiredString("Address"),
  logo: fileOrUrl,
  businessRegistrationNumber: validators.required(
    "Business Registration Number"
  ),
  panNumber: validators.required("PAN Number"),
  documents: z.object({
    registrationCertificate: fileOrUrl,
    panCard: fileOrUrl,
  }),
})

export type VendorFormSchemaType = z.infer<typeof VendorFormSchema>
