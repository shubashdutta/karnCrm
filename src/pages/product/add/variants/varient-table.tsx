import { useMemo, useState } from "react"
import type { FieldArrayWithId } from "react-hook-form"
import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"
import type { ProductFormSchemaType } from "../../schema"
import {
  VariantImageDialog,
  type ImageModalTarget,
} from "./varient-image-dialog"
import { buildValueLabelMap } from "./varient-table-util"
import { VariantSectionHeader } from "./varient-section-header"
import { AttributeValuePicker } from "./attribute-value-picker"
import { VariantsTable } from "./varients-table"

interface VariantTableProps {
  attributes: AttributeOptionType[]
  poolValueIds: Record<string, string[]>
  activeValueIds: Record<string, string[]>
  onToggleActiveValue: (attributeId: string, valueId: string) => void
  hasVariants: boolean
  fields: FieldArrayWithId<ProductFormSchemaType, "variants", "id">[]
  onRemoveVariant: (index: number) => void
}

export function VariantTable({
  attributes,
  poolValueIds,
  activeValueIds,
  onToggleActiveValue,
  hasVariants,
  fields,
  onRemoveVariant,
}: VariantTableProps) {
  const [imageModalTarget, setImageModalTarget] =
    useState<ImageModalTarget | null>(null)

  const valueLabelByKey = useMemo(
    () => buildValueLabelMap(attributes),
    [attributes]
  )

  const attributesWithPooledValues = attributes.filter(
    (attribute) => (poolValueIds[attribute.value] ?? []).length > 0
  )

  return (
    <div className="w-full space-y-6 font-sans text-gray-800">
      <div className="my-6 border-b border-dashed border-gray-200" />

      <VariantSectionHeader
        hasVariants={hasVariants}
        variantCount={fields.length}
      />

      {!hasVariants && (
        <p className="rounded-xl border border-dashed border-gray-200 px-4 py-6 text-center text-xs text-gray-400">
          Enable variant management above to select attribute values.
        </p>
      )}

      {hasVariants && (
        <>
          <AttributeValuePicker
            attributes={attributes}
            poolValueIds={poolValueIds}
            activeValueIds={activeValueIds}
            onToggleActiveValue={onToggleActiveValue}
          />

          {fields.length > 0 ? (
            <VariantsTable
              attributes={attributes}
              valueLabelByKey={valueLabelByKey}
              fields={fields}
              onRemoveVariant={onRemoveVariant}
              onOpenImageModal={setImageModalTarget}
            />
          ) : (
            attributesWithPooledValues.length > 0 && (
              <p className="rounded-xl border border-dashed border-gray-200 px-4 py-6 text-center text-xs text-gray-400">
                Select attribute values above to generate variants.
              </p>
            )
          )}
        </>
      )}

      <VariantImageDialog
        target={imageModalTarget}
        onClose={() => setImageModalTarget(null)}
      />
    </div>
  )
}
