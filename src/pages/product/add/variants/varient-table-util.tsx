import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"

export const valueKey = (attributeId: string, valueId: string) =>
  `${attributeId}::${valueId}`

export function buildValueLabelMap(attributes: AttributeOptionType[]) {
  const map = new Map<string, string>()
  attributes.forEach((attribute) => {
    attribute.values.forEach((value) => {
      map.set(valueKey(attribute.value, value.id), value.label)
    })
  })
  return map
}
