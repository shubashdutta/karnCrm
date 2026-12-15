import { InputField } from "@/components/extended-components/extended-input"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import type { ProductFormSchemaType } from "../schema"
import {
  getBrandLoadOptions,
  getCategoryLoadOptions,
} from "@/utils/loadOptions"
import InputAsyncSelect from "@/components/extended-components/input-async-select"
import uploadMultiImage from "@/hooks/use-upload-images"
import { END_POINT } from "@/constant/end-point"
import { useFormContext } from "react-hook-form"
import HealthInfoSection from "../HealthInfoSection"

interface Step1BasicInfoProps {
  /** Only set when editing an existing product — lets the category/brand
   *  selects show the right label immediately instead of just an id, or
   *  falling back to InputAsyncSelect's own fetch-by-id lookup. */
  defaultCategory?: { id: string; name: string } | null
  defaultBrand?: { id: string; name: string } | null
}

export function Step1BasicInfo({
  defaultCategory,
  defaultBrand,
}: Step1BasicInfoProps) {
  const form = useFormContext<ProductFormSchemaType>()
  const isConsumable = form.watch("isConsumable")

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Basic Information</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <InputField<ProductFormSchemaType>
            name="productName"
            label="Product Name *"
            placeholder="Enter product name"
          />
        </div>

        <div className="col-span-1">
          <InputField<ProductFormSchemaType>
            name="expiryAt"
            label="Expiry Date"
            type="date"
            isRequired={false}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputAsyncSelect<ProductFormSchemaType>
          name="categoryId"
          title="Category"
          placeholder="Select category"
          loadOptions={getCategoryLoadOptions}
          defaultOption={
            defaultCategory
              ? { label: defaultCategory.name, value: defaultCategory.id }
              : null
          }
        />
        <InputAsyncSelect<ProductFormSchemaType>
          name="brandId"
          title="Brand"
          placeholder="Select brand"
          loadOptions={getBrandLoadOptions}
          endPoint={END_POINT.BRAND.LIST}
          defaultOption={
            defaultBrand
              ? { label: defaultBrand.name, value: defaultBrand.id }
              : null
          }
        />
      </div>

      <div>
        <InputMultiFile<ProductFormSchemaType>
          name="productImage"
          title="Upload Product Images"
          onUpload={uploadMultiImage}
        />

        <InputTextarea<ProductFormSchemaType>
          name="shortDescription"
          label="Short Description"
          placeholder="Brief summary shown in product listings"
          isRequired
        />

        <InputTextarea<ProductFormSchemaType>
          name="description"
          label="Description"
          placeholder="Enter product description"
          isRequired
        />

        <div
          className={`mt-5 rounded-xl border p-4 transition-colors ${
            isConsumable
              ? "border-emerald-300 bg-emerald-50/50"
              : "border-gray-200 bg-white hover:border-emerald-200"
          }`}
        >
          <label
            htmlFor="is-consumable"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="is-consumable"
              type="checkbox"
              checked={isConsumable}
              onChange={(e) =>
                form.setValue("isConsumable", e.target.checked, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              className="mt-0.5 size-4 shrink-0 rounded accent-emerald-600"
            />
            <span>
              <span className="block text-sm font-semibold text-gray-800">
                Is this a food product?
              </span>
              <span className="mt-1 block text-xs text-gray-500">
                Enable this to add nutritional information for the product.
              </span>
            </span>
          </label>
        </div>

        {isConsumable && (
          <div className="mt-4">
            <HealthInfoSection />
          </div>
        )}
      </div>
    </div>
  )
}
