import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"
import type { ProductFormSchemaType } from "../schema"

const SHIPPING_CLASS_OPTIONS = [
  { label: "Premium", value: "Premium" },
  { label: "Standard", value: "Standard" },
]

const RETURN_PERIOD_OPTIONS = [
  { label: "7 Days", value: "7 Days" },
  { label: "14 Days", value: "14 Days" },
  { label: "30 Days", value: "30 Days" },
]

const WARRANTY_PERIOD_OPTIONS = [
  { label: "1 Year", value: "1 Year" },
  { label: "2 Years", value: "2 Years" },
]

export function Step3InventoryShipping() {
  return (
    <div className="space-y-6">
      {/* Inventory Header */}
      <div>
        <h2 className="text-lg font-bold text-gray-800">Inventory & Expiry</h2>
        <p className="text-xs text-gray-400">
          Stock levels and tracking configuration
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField<ProductFormSchemaType>
          name="lowStockAlert"
          label="Low Stock Alert *"
          type="number"
          placeholder="10"
        />
      </div>

      {/* Shipping Settings */}
      <div className="space-y-4 border-t border-gray-100 pt-4">
        <h3 className="text-sm font-bold text-gray-800">
          Shipping Configuration
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <InputField<ProductFormSchemaType>
            name="weight"
            label="Weight (Kg) *"
            type="number"
            placeholder="0.35"
          />
          <InputSelect<ProductFormSchemaType>
            name="shippingClass"
            title="Shipping Class *"
            placeholder="Select shipping class"
            options={SHIPPING_CLASS_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <InputField<ProductFormSchemaType>
            name="length"
            label="Length (cm)"
            type="number"
          />
          <InputField<ProductFormSchemaType>
            name="width"
            label="Width (cm)"
            type="number"
          />
          <InputField<ProductFormSchemaType>
            name="height"
            label="Height (cm)"
            type="number"
          />
        </div>
      </div>

      {/* Return & Warranty */}
      <div className="space-y-4 border-t border-gray-100 pt-4">
        <h3 className="text-sm font-bold text-gray-800">Refund & Warranty</h3>

        <div className="grid grid-cols-2 gap-4">
          <InputSelect<ProductFormSchemaType>
            name="returnPeriod"
            title="Return Period"
            placeholder="Select return period"
            options={RETURN_PERIOD_OPTIONS}
          />
          <InputSelect<ProductFormSchemaType>
            name="warrantyPeriod"
            title="Warranty Period"
            placeholder="Select warranty period"
            options={WARRANTY_PERIOD_OPTIONS}
          />
        </div>
      </div>
    </div>
  )
}
