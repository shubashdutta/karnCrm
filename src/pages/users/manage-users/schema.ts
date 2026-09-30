import { z } from "zod"
import { validators } from "@/utils/schema"

export const UserFormSchema = z.object({
  name: validators.requiredString("Name"),
  email: validators.email("Email"),
  phoneNo: validators.required("Phone No."),
  // department: validators.required("Department"),
  role: validators.required("Role"),
})

export type UserFormSchemaType = z.infer<typeof UserFormSchema>
