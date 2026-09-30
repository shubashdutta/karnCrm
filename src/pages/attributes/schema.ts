import { z } from "zod"
import { validators } from "@/utils/schema"
import { isColorAttribute } from "./utils"

// const AttributeOptionSchema = z.object({
//   value: validators.required("Option"),
//   code: z.string().optional(),
// })

export const AttributeFormSchema = z
  .object({
    name: validators.required("Attribute"),
    // only the options field's shape needs this addition
    options: z.array(
      z.object({
        id: z.string().optional(), // present for existing options, absent for new ones
        value: z.string().min(1, "Value is required"),
        code: z.string().optional(),
      })
    ),
  })
  .superRefine((data, ctx) => {
    if (!isColorAttribute(data.name)) return

    data.options.forEach((option, index) => {
      if (!option.code) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Color code is required",
          path: ["options", index, "code"],
        })
      }
    })
  })

export type AttributeFormSchemaType = z.infer<typeof AttributeFormSchema>
