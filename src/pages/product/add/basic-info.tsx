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
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Basic Information</h2>
      <div>
        <InputField<ProductFormSchemaType>
          name="productName"
          label="Product Name *"
          placeholder="Enter product name"
        />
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
        />

        <InputTextarea<ProductFormSchemaType>
          name="description"
          label="Description"
          placeholder="Enter product description"
        />
      </div>
    </div>
  )
}
