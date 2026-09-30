import { FiLayers } from "react-icons/fi"
import { useFormContext } from "react-hook-form"
import type { ProductFormSchemaType } from "../../schema"

interface VariantSectionHeaderProps {
  hasVariants: boolean
  variantCount: number
}

export function VariantSectionHeader({
  hasVariants,
  variantCount,
}: VariantSectionHeaderProps) {
  const form = useFormContext<ProductFormSchemaType>()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f3ebff] text-[#8a3fd1]">
          <FiLayers className="h-5 w-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-bold text-gray-800">
              Product Variants
            </h4>
            {hasVariants && variantCount > 0 && (
              <span className="rounded-full bg-[#f3ebff] px-2.5 py-0.5 text-xs font-bold text-[#8a3fd1]">
                {variantCount} variants
              </span>
            )}
          </div>
          <p className="text-xs text-gray-400">
            Generate size/color combinations automatically
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-gray-700">
          Enable variant management
        </span>
        <label className="relative inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            checked={hasVariants}
            onChange={(e) =>
              form.setValue("hasVariants", e.target.checked, {
                shouldDirty: true,
              })
            }
            className="peer sr-only"
          />
          <div className="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-[#8a3fd1] peer-focus:outline-none after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white" />
        </label>
      </div>
    </div>
  )
}
