import { useFormContext } from "react-hook-form"
import { FiImage, FiTrash2 } from "react-icons/fi"
import type { FieldArrayWithId } from "react-hook-form"
import type { ProductFormSchemaType } from "../../schema"
import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"
import type { ImageModalTarget } from "./varient-image-dialog"
import { useGeneratedVariantName } from "./use-generated-varient-name"
import { valueKey } from "./varient-table-util"

interface VariantTableRowProps {
  field: FieldArrayWithId<ProductFormSchemaType, "variants", "id">
  index: number
  attributes: AttributeOptionType[]
  valueLabelByKey: Map<string, string>
  onRemoveVariant: (index: number) => void
  onOpenImageModal: (target: ImageModalTarget) => void
}

export function VariantTableRow({
  field,
  index,
  attributes,
  valueLabelByKey,
  onRemoveVariant,
  onOpenImageModal,
}: VariantTableRowProps) {
  const form = useFormContext<ProductFormSchemaType>()
  const variant = form.watch(`variants.${index}`)

  const generatedName = useGeneratedVariantName(
    attributes,
    valueLabelByKey,
    index
  )

  const getValueLabel = (attributeId: string) => {
    const match = variant?.attributes.find((a) => a.attributeId === attributeId)
    if (!match) return "—"
    return (
      valueLabelByKey.get(valueKey(attributeId, match.attributeValueId)) ?? "—"
    )
  }

  return (
    <tr key={field.id} className="hover:bg-gray-50/50">
      <td className="py-3 pr-3 pl-6 font-bold text-gray-800">
        {String(index + 1).padStart(2, "0")}
      </td>

      {attributes.map((attribute) => (
        <td key={attribute.value} className="px-3 py-3">
          <span className="text-xs font-semibold text-gray-700">
            {getValueLabel(attribute.value)}
          </span>
        </td>
      ))}

      <td className="px-3 py-3">
        <input
          type="text"
          readOnly
          value={generatedName || "—"}
          title="Automatically generated from selected attribute values"
          className="w-32 cursor-not-allowed rounded-xl border border-gray-100 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-500 outline-none"
        />
      </td>

      <td className="px-3 py-3">
        <input
          type="text"
          {...form.register(`variants.${index}.sku`)}
          className="w-28 rounded-xl border border-gray-100 bg-[#f8f9fa] px-3 py-2 text-xs font-medium text-gray-700 transition-colors outline-none focus:border-[#8a3fd1]"
        />
      </td>

      <td className="px-3 py-3">
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute left-3 text-xs text-gray-400">
            Rs.
          </span>
          <input
            type="number"
            min={0}
            step="0.01"
            {...form.register(`variants.${index}.price`, {
              setValueAs: (v) => (v === "" ? undefined : Number(v)),
            })}
            className="w-28 rounded-xl border border-gray-100 bg-[#f8f9fa] py-2 pr-3 pl-9 text-xs font-medium text-gray-700 transition-colors outline-none focus:border-[#8a3fd1]"
          />
        </div>
      </td>

      <td className="px-3 py-3">
        <input
          type="number"
          {...form.register(`variants.${index}.stock`, { valueAsNumber: true })}
          className="w-20 rounded-xl border border-gray-100 bg-[#f8f9fa] px-3 py-2 text-center text-xs font-medium text-gray-700 transition-colors outline-none focus:border-[#8a3fd1]"
        />
      </td>

      <td className="px-3 py-3">
        <input
          type="number"
          {...form.register(`variants.${index}.alertStock`, {
            valueAsNumber: true,
          })}
          className="w-20 rounded-xl border border-gray-100 bg-[#f8f9fa] px-3 py-2 text-center text-xs font-medium text-gray-700 transition-colors outline-none focus:border-[#8a3fd1]"
        />
      </td>

      <td className="py-3 pr-6 pl-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onRemoveVariant(index)}
            className="text-red-400 transition hover:text-red-500"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Set image"
            onClick={() => {
              const firstAttr = variant?.attributes[0]
              if (firstAttr) {
                onOpenImageModal({
                  attributeId: firstAttr.attributeId,
                  variantIndex: index,
                  attributeLabel: "",
                  valueId: firstAttr.attributeValueId,
                  valueLabel: "",
                })
              }
            }}
            className="text-purple-300 transition hover:text-[#8a3fd1]"
          >
            <FiImage className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  )
}
