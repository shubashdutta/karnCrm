import { z } from "zod"
import { validators } from "@/utils/schema"

export const MediaFormSchema = z.object({
  fileName: validators.requiredString("Name"),
  originalName: validators.requiredString("Original Name"),
  url: validators.requiredString("URL"),
  path: validators.requiredString("Path"),
  type: validators.requiredString("Type"),
  mimeType: validators.requiredString("MIME Type"),
  extension: validators.requiredString("Extension"),
  size: z.number().min(0, "Size must be a non-negative number"),
})

export type MediaFormSchemaType = z.infer<typeof MediaFormSchema>
