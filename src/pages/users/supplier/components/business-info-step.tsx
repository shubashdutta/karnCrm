import InputSelect from "@/components/extended-components/input-select"
import InputMultiSelect from "@/components/extended-components/input-multi-select"
import { InputField } from "@/components/extended-components/extended-input"
import useGetCategories from "@/pages/category/hooks/use-get-categories"
import useGetBrands from "@/pages/brand/hooks/use-get-brands"
import {
  SUPPLIER_CURRENCY_OPTIONS,
  SUPPLIER_PAYMENT_TERMS_OPTIONS,
} from "../constant"
import type { SupplierFormSchemaType } from "../schema"

const BusinessInfoStep = () => {
  const { categories, isLoading: isCategoriesLoading } = useGetCategories()
  const { data: brands, isLoading: isBrandsLoading } = useGetBrands()

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  const categoryOptions = categories.map((category) => ({
    label: category.name,
    value: category.id,
  }))
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  const brandOptions = brands.map((brand) => ({
    label: brand.name,
    value: brand.id,
  }))

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-sm font-semibold text-tertiary-100">
        Business Info
      </h2>

      <div className="space-y-5">
        <InputMultiSelect<SupplierFormSchemaType>
          name="categories"
          title="Category"
          placeholder="Select Category"
          options={categoryOptions}
          isLoading={isCategoriesLoading}
        />

        <div className="grid grid-cols-2 gap-4">
          <InputMultiSelect<SupplierFormSchemaType>
            name="brands"
            title="Brands"
            placeholder="Select Brands"
            options={brandOptions}
            isLoading={isBrandsLoading}
          />
          <InputSelect<SupplierFormSchemaType>
            name="preferredCurrency"
            title="Preferred Currency"
            placeholder="Select Currency"
            options={SUPPLIER_CURRENCY_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputSelect<SupplierFormSchemaType>
            name="paymentTerms"
            title="Payment Terms"
            placeholder="Select Payment Terms"
            options={SUPPLIER_PAYMENT_TERMS_OPTIONS}
          />
          <InputField<SupplierFormSchemaType>
            name="averageDeliveryTime"
            label="Average Delivery Time"
            placeholder="Set average Delivery Time"
            type="time"
          />
        </div>
      </div>
    </div>
  )
}

export default BusinessInfoStep
