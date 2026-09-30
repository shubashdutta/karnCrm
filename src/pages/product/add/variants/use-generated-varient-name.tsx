// use-generated-variant-name.ts
import { useEffect, useMemo } from "react"
import { useFormContext } from "react-hook-form"
import type { ProductFormSchemaType } from "../../schema"
import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"
import { valueKey } from "./varient-table-util"

export function useGeneratedVariantName(
  attributes: AttributeOptionType[],
  valueLabelByKey: Map<string, string>,
  index: number
) {
  const form = useFormContext<ProductFormSchemaType>()
  const productName = form.watch("productName")
  const variantAttributes = form.watch(`variants.${index}.attributes`)

  const attributePart = useMemo(() => {
    if (!variantAttributes?.length) return ""
    return attributes
      .map((attribute) => {
        const match = variantAttributes.find(
          (a) => a.attributeId === attribute.value
        )
        if (!match) return null
        return (
          valueLabelByKey.get(
            valueKey(attribute.value, match.attributeValueId)
          ) ?? null
        )
      })
      .filter((label): label is string => Boolean(label))
      .join(" / ")
  }, [attributes, variantAttributes, valueLabelByKey])

  const generatedName = useMemo(() => {
    if (!attributePart) return productName ? productName.trim() : ""
    return productName
      ? `${productName.trim()} - ${attributePart}`
      : attributePart
  }, [productName, attributePart])

  useEffect(() => {
    if (generatedName) {
      form.setValue(`variants.${index}.name`, generatedName, {
        shouldDirty: true,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatedName, index])

  return generatedName
}
