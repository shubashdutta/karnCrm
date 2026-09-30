import { useEffect, useMemo, useState } from "react"
import { useFieldArray, useFormContext } from "react-hook-form"
import { FiPlus, FiX } from "react-icons/fi"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import useDisclosure from "@/hooks/use-disclosure"
import { VariantTable } from "./variants/varient-table"
import type { ProductFormSchemaType, ProductVariant } from "../schema"
import type { AttributeOptionType } from "../hooks/get-attribute-load-options"
import AttributeName from "@/pages/attributes/components/attribute"
import InputMultiSelect from "@/components/extended-components/input-multi-select"
import useGetAttributes from "@/pages/attributes/hooks/use-get-attributes"

export function Step2Variants() {
  const form = useFormContext<ProductFormSchemaType>()
  const { fields, replace, remove } = useFieldArray({
    control: form.control,
    name: "variants",
  })

  console.log("isValid:", form.formState.isValid)
  console.log("errors:", form.formState.errors)
  console.log("current values:", form.watch())

  const hasVariants = form.watch("hasVariants")
  const price = form.watch("variants.0.price")

  const attributeIds = (form.watch("attributes") ?? []) as string[]

  const { attributes, isLoading: isAttributesLoading } = useGetAttributes()

  const attributeOptions = useMemo<AttributeOptionType[]>(
    () =>
      attributes.map((attribute) => ({
        label: attribute.name,
        value: attribute.id,
        values: attribute.values.map((value) => ({
          label: value.value,
          value: value.id,
          id: value.id,
        })),
      })),
    [attributes]
  )

  const selectedAttributes = useMemo<AttributeOptionType[]>(() => {
    if (attributeIds.length === 0) return []
    const ids = new Set(attributeIds)
    return attributeOptions.filter((option) => ids.has(option.value))
  }, [attributeIds, attributeOptions])

  const poolValueIds = (form.watch("attributeValuePool") ?? {}) as Record<
    string,
    string[]
  >
  const activeValueIds = (form.watch("attributeValueActive") ?? {}) as Record<
    string,
    string[]
  >

  const togglePoolValue = (attributeId: string, valueId: string) => {
    const current = poolValueIds[attributeId] ?? []
    const isCurrentlyPooled = current.includes(valueId)
    const nextPool = isCurrentlyPooled
      ? current.filter((v) => v !== valueId)
      : [...current, valueId]

    form.setValue(
      "attributeValuePool",
      { ...poolValueIds, [attributeId]: nextPool },
      { shouldDirty: true }
    )

    // Un-pooling a value must also drop it from active — it can't stay
    // checked at the bottom if it's no longer available to pick from.
    if (isCurrentlyPooled) {
      const activeCurrent = activeValueIds[attributeId] ?? []
      if (activeCurrent.includes(valueId)) {
        form.setValue(
          "attributeValueActive",
          {
            ...activeValueIds,
            [attributeId]: activeCurrent.filter((v) => v !== valueId),
          },
          { shouldDirty: true }
        )
      }
    }
  }

  const toggleActiveValue = (attributeId: string, valueId: string) => {
    const current = activeValueIds[attributeId] ?? []
    const next = current.includes(valueId)
      ? current.filter((v) => v !== valueId)
      : [...current, valueId]

    form.setValue(
      "attributeValueActive",
      { ...activeValueIds, [attributeId]: next },
      { shouldDirty: true }
    )
  }

  const removeAttribute = (attributeId: string) => {
    form.setValue(
      "attributes",
      attributeIds.filter((id) => id !== attributeId),
      { shouldDirty: true }
    )

    const { [attributeId]: _pooled, ...restPool } = poolValueIds
    form.setValue("attributeValuePool", restPool, { shouldDirty: true })

    const { [attributeId]: _active, ...restActive } = activeValueIds
    form.setValue("attributeValueActive", restActive, { shouldDirty: true })
  }

  const [attributeToDelete, setAttributeToDelete] =
    useState<AttributeOptionType | null>(null)

  const generatedVariants = useMemo<ProductVariant[]>(() => {
    if (!hasVariants) return []

    const axes = selectedAttributes
      .map((attribute) => ({
        attribute,
        values: attribute.values.filter((v) =>
          (activeValueIds[attribute.value] ?? []).includes(v.id)
        ),
      }))
      .filter((axis) => axis.values.length > 0)

    if (axes.length === 0) return []

    type Combo = {
      attributeId: string
      attributeValueId: string
      label: string
    }[]

    const combinations = axes.reduce<Combo[]>(
      (acc, axis) =>
        acc.flatMap((combo) =>
          axis.values.map((value) => [
            ...combo,
            {
              attributeId: axis.attribute.value,
              attributeValueId: value.id,
              label: value.label,
            },
          ])
        ),
      [[]]
    )

    const existing = form.getValues("variants") ?? []

    return combinations.map((combo) => {
      const id = combo.map((c) => c.attributeValueId).join("-")
      const label = combo.map((c) => c.label).join(" / ")
      const existingVariant = existing.find((v) => v.id === id)

      return (
        existingVariant ?? {
          id,
          label,
          attributes: combo.map(({ attributeId, attributeValueId }) => ({
            attributeId,
            attributeValueId,
          })),
          sku: `WA-${id.slice(0, 8)}`,
          price: price || 89.99,
          stock: 10,
          alertStock: 5,
        }
      )
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAttributes, activeValueIds, hasVariants, price])

  useEffect(() => {
    replace(generatedVariants)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatedVariants])

  const addModal = useDisclosure()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="max-w-md flex-1">
          <InputMultiSelect
            name="attributes"
            title="attribute"
            placeholder="Search Attributes"
            options={attributeOptions}
            isLoading={isAttributesLoading}
          />
        </div>
        <button
          type="button"
          onClick={addModal.open}
          className="flex h-10 items-center gap-1.5 rounded-lg bg-[#f3ebff] px-4 py-2 text-xs font-semibold text-[#8a3fd1] transition hover:bg-[#ebd9ff]"
        >
          <FiPlus className="h-4 w-4" /> New Attributes
        </button>
      </div>

      {selectedAttributes.length > 0 && (
        <div className="space-y-4">
          {selectedAttributes.map((attribute) => (
            <div key={attribute.value} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">
                  {attribute.label}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${attribute.label}`}
                  onClick={() => setAttributeToDelete(attribute)}
                  className="rounded-full p-0.5 text-red-500 hover:bg-red-50"
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {attribute.values.map((value) => {
                  const isPooled = (
                    poolValueIds[attribute.value] ?? []
                  ).includes(value.id)

                  return (
                    <button
                      key={value.id}
                      type="button"
                      onClick={() => togglePoolValue(attribute.value, value.id)}
                      className={`min-w-[60px] rounded-xl border px-4 py-2 text-xs font-semibold transition-all ${
                        isPooled
                          ? "border-[#8a3fd1] bg-[#f8f3ff] text-[#8a3fd1]"
                          : "border-gray-200 bg-gray-50/50 text-gray-400 hover:border-gray-300 hover:text-gray-600"
                      }`}
                    >
                      {value.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <VariantTable
        attributes={selectedAttributes}
        poolValueIds={poolValueIds}
        activeValueIds={activeValueIds}
        onToggleActiveValue={toggleActiveValue}
        hasVariants={hasVariants}
        fields={fields}
        onRemoveVariant={remove}
      />

      <ExtendedDialog
        open={addModal.isOpen}
        onOpenChange={addModal.set}
        title="Add New Attributes"
      >
        <AttributeName onClose={addModal.close} />
      </ExtendedDialog>

      <ExtendedDialog
        open={!!attributeToDelete}
        onOpenChange={(open) => !open && setAttributeToDelete(null)}
        title="Remove attribute?"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Remove{" "}
            <span className="font-semibold text-gray-800">
              {attributeToDelete?.label}
            </span>{" "}
            from this product? Any variants built from it will be regenerated
            without it.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAttributeToDelete(null)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                if (attributeToDelete) removeAttribute(attributeToDelete.value)
                setAttributeToDelete(null)
              }}
              className="rounded-lg bg-red-500 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      </ExtendedDialog>
    </div>
  )
}
