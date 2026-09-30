import { z } from "zod"
import { validators } from "@/utils/schema"

export const VendorFormSchema = z.object({
  businessName: validators.requiredString("Business Name"),
  email: validators.email("Email"),
  phoneNo: validators.required("Phone No."),
  category: validators.required("Category"),
  location: validators.requiredString("Location"),
  businessRegistrationNo: validators.required("Business Registration No."),
  permanentAccountNo: validators.required("Permanent Account No."),

  documentType: z.enum(["business", "company"]),
  businessRegistrationDocument: z.union([z.instanceof(File), z.string()]),
  panVatDocument: z.union([z.instanceof(File), z.string()]),
  tinDocument: z.union([z.instanceof(File), z.string()]),

  bank: validators.requiredString("Bank"),
  accountName: validators.requiredString("Account Name"),
  accountNumber: validators.required("Account Number"),
  bankBranch: validators.requiredString("Bank Branch"),
})

export type VendorFormSchemaType = z.infer<typeof VendorFormSchema>
