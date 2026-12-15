import { useEffect } from "react"
import { useFormContext } from "react-hook-form"
import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"
import type { ProductFormSchemaType } from "../schema"
import useGetWarehouses from "@/pages/warehouse/hooks/use-get-warehouses"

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
  const form = useFormContext<ProductFormSchemaType>()
  const { data, isLoading, error } = useGetWarehouses()
  const warehouses = data?.records ?? []
  const activeWarehouses = warehouses.filter(
    (warehouse) => warehouse.status === "ACTIVE"
  )
  const defaultWarehouses = activeWarehouses.filter(
    (warehouse) => warehouse.isDefault
  )
  const defaultWarehouseId =
    defaultWarehouses.length === 1 ? defaultWarehouses[0].id : ""
  const warehouseError = form.formState.errors.warehouseId?.message

  useEffect(() => {
    if (
      defaultWarehouseId &&
      !form.getValues("warehouseId") &&
      !form.getFieldState("warehouseId").isTouched
    ) {
      form.setValue("warehouseId", defaultWarehouseId, {
        shouldValidate: Boolean(warehouseError),
      })
    }
  }, [defaultWarehouseId, form, warehouseError])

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

      <div>
        <label
          htmlFor="warehouseId"
          className="mb-1 block text-sm font-normal text-tertiary-100"
        >
          Warehouse <span className="text-destructive">*</span>
        </label>
        <select
          id="warehouseId"
          required
          aria-invalid={Boolean(warehouseError)}
          {...form.register("warehouseId")}
          className={`h-10 w-full rounded-md border bg-[#D3D4D6]/20 px-3 text-sm text-tertiary-100 outline-none transition-colors focus:border-primary-400 ${
            warehouseError ? "border-destructive" : "border-[#D3D4D6]"
          }`}
        >
          <option value="">Select a warehouse</option>
          {warehouses.map((warehouse) => (
            <option
              key={warehouse.id}
              value={warehouse.id}
              disabled={warehouse.status !== "ACTIVE"}
            >
              {warehouse.name}
              {warehouse.status !== "ACTIVE" ? " (Inactive)" : ""}
            </option>
          ))}
        </select>
        {warehouseError && (
          <p role="alert" className="mt-1 text-xs text-destructive">
            {warehouseError}
          </p>
        )}
        {isLoading && (
          <p className="mt-1 text-xs text-tertiary-300">
            Loading warehouses…
          </p>
        )}
        {error && (
          <p role="alert" className="mt-1 text-xs text-destructive">
            Warehouses could not be loaded. Please try again.
          </p>
        )}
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
