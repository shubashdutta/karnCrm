import React from "react"
import { useFormContext } from "react-hook-form"
import { Percent, ShieldCheck, Crown, UserCheck } from "lucide-react"
import {
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { cn } from "@/lib/utils"
import type {
  CampaignFormSchemaType,
  VendorEligibilityType,
  ParticipationModeType,
} from "../schema"
import { Checkbox } from "@/components/ui/checkbox"
import { InputField } from "@/components/extended-components/extended-input"

interface VendorOption {
  id: VendorEligibilityType
  title: string
  icon: React.ElementType
}

const VENDOR_OPTIONS: VendorOption[] = [
  { id: "ALL", title: "All Vendors", icon: Percent },
  { id: "VERIFIED_ONLY", title: "Verified Vendor Only", icon: ShieldCheck },
  { id: "PREMIUM_VENDORS", title: "Premium Vendors", icon: Crown },
  { id: "SELECTED_VENDORS", title: "Selected Vendors", icon: UserCheck },
]

const PARTICIPATION_MODES: { id: ParticipationModeType; label: string }[] = [
  { id: "AUTOMATIC", label: "Automatic Enrollment" },
  { id: "REQUEST_APPROVAL", label: "Vendor must request approval" },
  { id: "INVITED_ONLY", label: "Invited Only" },
]

export const VendorEligibilityForm = () => {
  const form = useFormContext<CampaignFormSchemaType>()

  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Vendor Participation
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Choose the vendor who can participate in this offer.
        </p>
      </div>

      {/* Vendor Eligibility Grid Options */}
      <FormField
        control={form.control}
        name="vendorEligibilityType"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Vendor Eligibility <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {VENDOR_OPTIONS.map((option) => {
                  const Icon = option.icon
                  const isSelected = field.value === option.id

                  return (
                    <div
                      key={option.id}
                      onClick={() => field.onChange(option.id)}
                      className={cn(
                        "flex cursor-pointer items-center space-x-3 rounded-xl border p-3.5 transition-all duration-200 select-none",
                        isSelected
                          ? "border-purple-600 bg-purple-50/30 ring-1 ring-purple-600"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-semibold",
                          isSelected
                            ? "bg-primary-500 text-white"
                            : "bg-slate-100 text-slate-600"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span
                        className={cn(
                          "text-sm font-medium",
                          isSelected
                            ? "font-semibold text-purple-900"
                            : "text-slate-700"
                        )}
                      >
                        {option.title}
                      </span>
                    </div>
                  )
                })}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* Participation Mode & Constraints */}
      <div className="grid grid-cols-1 gap-8 pt-2 md:grid-cols-2">
        {/* Participation Mode Radio Options */}

        <FormItem className="space-y-3">
          <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
            Participation Mode <span className="text-red-500">*</span>
          </FormLabel>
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
          <FormMessage />
        </FormItem>

        {/* Numeric Limits */}
        <div className="space-y-4">
          <InputField
            name="maxProductPerVendor"
            label="Max Products Per Vendor"
            type="number"
            placeholder="50"
          />

          <InputField
            name="maxParticipatingVendor"
            label="Max Participating Vendors"
            type="number"
            placeholder="200"
          />
        </div>
      </div>
    </div>
  )
}
