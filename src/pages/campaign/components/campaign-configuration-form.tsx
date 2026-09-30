import React from "react"
import { useFormContext } from "react-hook-form"
import { Percent, Tag, Gift, Truck, Layers, Coins, Ticket } from "lucide-react"
import {
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import type { CampaignFormSchemaType, OfferType } from "../schema"

interface OfferCardOption {
  id: OfferType
  title: string
  description: string
  icon: React.ElementType
}

const OFFER_OPTIONS: OfferCardOption[] = [
  {
    id: "PERCENTAGE_DISCOUNT",
    title: "Percentage Discount",
    description: "% off the total price",
    icon: Percent,
  },
  {
    id: "FIXED_AMOUNT",
    title: "Fixed Amount",
    description: "Flat amount off",
    icon: Tag,
  },
  {
    id: "BUY_X_GET_Y",
    title: "Buy x Get Y",
    description: "No cost for delivery",
    icon: Gift,
  },
  {
    id: "FREE_SHIPPING",
    title: "Free Shipping",
    description: "Waive shipping fees",
    icon: Truck,
  },
  {
    id: "BUNDLE_OFFER",
    title: "Bundel Offer",
    description: "Grouped product pricing",
    icon: Layers,
  },
  {
    id: "CASHBACK",
    title: "Cashback",
    description: "Return % as wallet credit",
    icon: Coins,
  },
  {
    id: "COUPON_CAMPAIGN",
    title: "Coupon Campaign",
    description: "Code-based activation",
    icon: Ticket,
  },
]

export const CampaignConfigurationForm = () => {
  const form = useFormContext<CampaignFormSchemaType>()

  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Step Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Offer Configuration
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Choose the offer type and configure discount parameters.
        </p>
      </div>

      {/* Offer Type Selection Cards */}
      <FormField
        control={form.control}
        name="offerType"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Campaign Name <span className="text-red-500">*</span>
            </FormLabel>
            <FormControl>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {OFFER_OPTIONS.map((option) => {
                  const Icon = option.icon
                  const isSelected = field.value === option.id

                  return (
                    <div
                      key={option.id}
                      onClick={() => field.onChange(option.id)}
                      className={cn(
                        "relative flex cursor-pointer flex-col rounded-xl border p-4 transition-all duration-200 select-none",
                        isSelected
                          ? "border-purple-600 bg-purple-50/20 ring-1 ring-purple-600"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      )}
                    >
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-sm font-medium text-slate-900">
                        {option.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-400">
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

      {/* Additional Options Toggles */}
      <div className="space-y-4 pt-2">
        <label className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Additional Options <span className="text-red-500">*</span>
        </label>

        <div className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
          {/* Auto Apply Discount */}
          <FormField
            control={form.control}
            name="autoApplyDiscount"
            render={({ field }) => (
              <FormItem className="flex items-center space-y-0 space-x-3">
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-primary-500"
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm font-normal text-slate-700">
                  Auto Apply Discount
                </FormLabel>
              </FormItem>
            )}
          />

          {/* Coupon Code Required */}
          <FormField
            control={form.control}
            name="couponCode"
            render={({ field }) => (
              <FormItem className="flex items-center space-y-0 space-x-3">
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-primary-500"
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm font-normal text-slate-700">
                  Coupon Code Required
                </FormLabel>
              </FormItem>
            )}
          />

          {/* Allow Stack with other Offers */}
          <FormField
            control={form.control}
            name="stackWithOtherOffer"
            render={({ field }) => (
              <FormItem className="flex items-center space-y-0 space-x-3">
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-primary-500"
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm font-normal text-slate-700">
                  Allow Stack with other Offers
                </FormLabel>
              </FormItem>
            )}
          />

          {/* Featured Campaign */}
          <FormField
            control={form.control}
            name="featuredCamping"
            render={({ field }) => (
              <FormItem className="flex items-center space-y-0 space-x-3">
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-primary-500"
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm font-normal text-slate-700">
                  Featured Campaign
                </FormLabel>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  )
}
