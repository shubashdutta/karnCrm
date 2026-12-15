import { useFormContext } from "react-hook-form"
import type { FieldArrayWithId } from "react-hook-form"
import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"
import type { ProductFormSchemaType } from "../../schema"
import type { ImageModalTarget } from "./varient-image-dialog"
import { VariantTableRow } from "./varient-table-row"

interface VariantsTableProps {
  attributes: AttributeOptionType[]
  valueLabelByKey: Map<string, string>
  fields: FieldArrayWithId<ProductFormSchemaType, "variants", "id">[]
  onRemoveVariant: (index: number) => void
  onOpenImageModal: (target: ImageModalTarget) => void
}

export function VariantsTable({
  attributes,
  valueLabelByKey,
  fields,
  onRemoveVariant,
  onOpenImageModal,
}: VariantsTableProps) {
  const form = useFormContext<ProductFormSchemaType>()
  const watchedVariants = form.watch("variants")

  const totalStock =
    watchedVariants?.reduce((sum, v) => sum + (v.stock || 0), 0) ?? 0

  return (
    <div className="space-y-4">
      {/* <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-[#f8f9fa] text-[10px] font-bold tracking-wider text-gray-400 uppercase">
              <th className="py-3.5 pr-3 pl-6">VARIANT</th>
              {attributes.map((attribute) => (
                <th key={attribute.value} className="px-3 py-3.5">
                  {attribute.label.toUpperCase()}
                </th>
              ))}
              <th className="px-3 py-3.5">NAME</th>
              <th className="px-3 py-3.5">SKU</th>
              <th className="px-3 py-3.5">PRICE</th>
              <th className="px-3 py-3.5">STOCK</th>
              <th className="px-3 py-3.5">ALERT STOCK</th>
              <th className="py-3.5 pr-6 pl-3 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/70 text-gray-700">
            {fields.map((field, index) => (
              <VariantTableRow
                key={field.id}
                field={field}
                index={index}
                attributes={attributes}
                valueLabelByKey={valueLabelByKey}
                onRemoveVariant={onRemoveVariant}
                onOpenImageModal={onOpenImageModal}
              />
            ))}
          </tbody>
        </table>
      </div> */}

      <div className="w-full min-w-0 overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-xs">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-gray-100 bg-[#f8f9fa] text-[10px] font-bold tracking-wider text-gray-400 uppercase">
              <th className="py-3.5 pr-3 pl-6">VARIANT</th>
              {attributes.map((attribute) => (
                <th
                  key={attribute.value}
                  className="px-3 py-3.5 whitespace-nowrap"
                >
                  {attribute.label.toUpperCase()}
                </th>
              ))}
              <th className="px-3 py-3.5 whitespace-nowrap">NAME</th>
              <th className="px-3 py-3.5 whitespace-nowrap">SKU</th>
              <th className="px-3 py-3.5 whitespace-nowrap">PRICE</th>
              <th className="px-3 py-3.5 whitespace-nowrap">STOCK</th>
              <th className="px-3 py-3.5 whitespace-nowrap">ALERT STOCK</th>
              <th className="py-3.5 pr-6 pl-3 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/70 text-gray-700">
            {fields.map((field, index) => (
              <VariantTableRow
                key={field.id}
                field={field}
                index={index}
                attributes={attributes}
                valueLabelByKey={valueLabelByKey}
                onRemoveVariant={onRemoveVariant}
                onOpenImageModal={onOpenImageModal}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold text-gray-700">
          Total Stock <span className="text-red-500">*</span>
        </label>
        <div className="w-full rounded-xl border border-gray-100 bg-[#f8f9fa] px-4 py-3 text-xs font-semibold text-gray-700">
          {totalStock}
        </div>
      </div>
    </div>
  )
}
