import { useFormContext } from "react-hook-form"
import {
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { cn } from "@/lib/utils"
import type { CampaignFormSchemaType, ProductEligibilityType } from "../schema"

interface ProductEligibilityOption {
  id: ProductEligibilityType
  title: string
  description: string
}

const PRODUCT_OPTIONS: ProductEligibilityOption[] = [
  {
    id: "ALL",
    title: "All Products",
    description: "All products across all vendors",
  },
  {
    id: "ONLY_ELECTRONICS",
    title: "Only For electronics",
    description: "Top-rated sellers with exclusive offers",
  },
  {
    id: "SELECTED_CATEGORY",
    title: "Selected Category",
    description: "All products across all vendors",
  },
  {
    id: "SELECTED_BRANDS",
    title: "Selected Brands",
    description: "Latest products added this month",
  },
  {
    id: "SELECTED_PRODUCT",
    title: "Selected Product",
    description: "Most popular items by sales",
  },
]

export const ProductEligibilityForm = () => {
  const form = useFormContext<CampaignFormSchemaType>()

  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Step Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Eligible Products
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Define which products are included in this campaign.
        </p>
      </div>

      {/* Product Selection Options */}
      <FormField
        control={form.control}
        name="productEligibilityType"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Vendor Eligibility <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {PRODUCT_OPTIONS.map((option) => {
                  const isSelected = field.value === option.id

                  return (
                    <div
                      key={option.id}
                      onClick={() => field.onChange(option.id)}
                      className={cn(
                        "relative flex min-h-[90px] cursor-pointer flex-col justify-center rounded-xl border p-5 transition-all duration-200 select-none",
                        isSelected
                          ? "border-purple-600 bg-purple-50/30 ring-1 ring-purple-600"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <h4
                        className={cn(
                          "text-sm font-semibold",
                          isSelected ? "text-purple-950" : "text-slate-800"
                        )}
                      >
                        {option.title}
                      </h4>
                      <p
                        className={cn(
                          "mt-1 text-xs",
                          isSelected ? "text-purple-700/70" : "text-slate-400"
                        )}
                      >
                        {option.description}
                      </p>
                    </div>
                  )
                })}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
