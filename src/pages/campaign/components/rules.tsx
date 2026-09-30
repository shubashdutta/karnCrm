import { useFormContext } from "react-hook-form"
import {
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { InputField } from "@/components/extended-components/extended-input"
import type { CampaignFormSchemaType, ParticipationModeType } from "../schema"
import InputSelect from "@/components/extended-components/input-select"

const PARTICIPATION_MODES: { id: ParticipationModeType; label: string }[] = [
  { id: "AUTOMATIC", label: "Automatic Enrollment" },
  { id: "REQUEST_APPROVAL", label: "Vendor must request approval" },
  { id: "INVITED_ONLY", label: "Invited Only" },
]

export const RulesForm = () => {
  const form = useFormContext<CampaignFormSchemaType>()

  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Step Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Campaign Rules</h2>
        <p className="mt-1 text-sm text-slate-500">
          Define limits and constraints for the campaign redemption.
        </p>
      </div>

      {/* Numeric Limit Fields */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputSelect
          name="discountType"
          title="Discount Type"
          options={[
            { value: "PERCENTAGE", label: "Percentage" },
            { value: "FIXED_AMOUNT", label: "Fixed Amount" },
          ]}
        />
        <InputField
          name="discountAmount"
          label="Discount Amount"
          type="number"
        />
        <InputField
          name="minimumOrderValue"
          label="Minimum Order Value"
          type="number"
        />
        <InputField
          name="maximumDiscount"
          label="Maximum Discount"
          type="number"
        />
        <InputField
          name="customerUsageLimit"
          label="Customer Usage Limit"
          type="number"
        />
        <InputField
          name="totalRedemptions"
          label="Total Redemption Limit"
          type="number"
        />
        <InputField
          name="perVendorRedemptionLimit"
          label="Per Vendor Redemption Limit"
          type="number"
        />
      </div>

      {/* Participation Mode Checkbox Group */}
      <FormField
        control={form.control}
        name="participationMode"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Participation Mode <span className="text-red-500">*</span>
            </FormLabel>
            <div className="flex flex-col space-y-3 pt-1">
              {PARTICIPATION_MODES.map((mode) => {
                const isChecked = field.value?.includes(mode.id)

                return (
                  <FormItem
                    key={mode.id}
                    className="flex flex-row items-center space-y-0 space-x-3"
                  >
                    <FormControl>
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={(checked) => {
                          const currentValues = field.value || []
                          if (checked) {
                            field.onChange([...currentValues, mode.id])
                          } else {
                            field.onChange(
                              currentValues.filter((val) => val !== mode.id)
                            )
                          }
                        }}
                        className="data-[state=checked]:border-purple-600 data-[state=checked]:bg-primary-500"
                      />
                    </FormControl>
                    <FormLabel className="cursor-pointer text-sm font-normal text-slate-700">
                      {mode.label}
                    </FormLabel>
                  </FormItem>
                )
              })}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
