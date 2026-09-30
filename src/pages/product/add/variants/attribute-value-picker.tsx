import type { AttributeOptionType } from "../../hooks/get-attribute-load-options"

interface AttributeValuePickerProps {
  attributes: AttributeOptionType[]
  poolValueIds: Record<string, string[]>
  activeValueIds: Record<string, string[]>
  onToggleActiveValue: (attributeId: string, valueId: string) => void
}

export function AttributeValuePicker({
  attributes,
  poolValueIds,
  activeValueIds,
  onToggleActiveValue,
}: AttributeValuePickerProps) {
  const attributesWithPooledValues = attributes.filter(
    (attribute) => (poolValueIds[attribute.value] ?? []).length > 0
  )

  if (attributesWithPooledValues.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-gray-200 px-4 py-6 text-center text-xs text-gray-400">
        Select attribute values above to make them available here.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {attributesWithPooledValues.map((attribute) => {
        const pooled = poolValueIds[attribute.value] ?? []
        const active = activeValueIds[attribute.value] ?? []

        const values = attribute.values
          .filter((v) => pooled.includes(v.id))
          .sort((a, b) => {
            const aActive = active.includes(a.id) ? 0 : 1
            const bActive = active.includes(b.id) ? 0 : 1
            return aActive - bActive
          })

        return (
          <div key={attribute.value} className="space-y-2">
            <label className="block text-xs font-bold text-gray-700">
              {attribute.label}
            </label>
            <div className="flex flex-wrap gap-2">
              {values.map((value) => {
                const isActive = active.includes(value.id)
                return (
                  <button
                    key={value.id}
                    type="button"
                    onClick={() =>
                      onToggleActiveValue(attribute.value, value.id)
                    }
                    className={
                      isActive
                        ? "flex min-w-[60px] items-center gap-2 rounded-xl border border-[#8a3fd1] bg-[#f8f3ff] px-3 py-2 text-xs font-semibold text-[#8a3fd1]"
                        : "min-w-[60px] rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2 text-xs font-semibold text-gray-400 transition-all hover:border-gray-300 hover:text-gray-600"
                    }
                  >
                    {value.label}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
