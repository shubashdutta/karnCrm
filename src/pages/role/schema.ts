import { z } from "zod"
import { validators } from "@/utils/schema"

export const RoleFormSchema = z.object({
  name: validators.requiredString("Role name"),
  description: validators.requiredString("Description"),
})

export type RoleFormSchemaType = z.infer<typeof RoleFormSchema>
