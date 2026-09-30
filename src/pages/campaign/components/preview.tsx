import { useFormContext } from "react-hook-form"
import { Calendar, Percent, Tag, Users } from "lucide-react"
import type { CampaignFormSchemaType } from "../schema"

const VENDOR_ELIGIBILITY_LABEL: Record<string, string> = {
  ALL: "All Vendors",
  VERIFIED_ONLY: "Verified Vendors Only",
  PREMIUM_VENDORS: "Premium Vendors",
  SELECTED_VENDORS: "Selected Vendors",
}

const PARTICIPATION_MODE_LABEL: Record<string, string> = {
  AUTOMATIC: "Automatic Enrollment",
  REQUEST_APPROVAL: "Requires Approval",
  INVITED_ONLY: "Invited Only",
}

const Badge = ({ label }: { label: string }) => (
  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
    {label}
  </span>
)

export function CampaignPreview() {
  const form = useFormContext<CampaignFormSchemaType>()

  const [
    name,
    description,
    type,
    bannerImage,
    discountType,
    discountAmount,
    startDate,
    endDate,
    startTime,
    endTime,
    timezone,
    vendorEligibilityType,
    participationMode,
    productEligibilityType,
    maxProductPerVendor,
    maxParticipatingVendor,
    minimumOrderValue,
    maximumDiscount,
    customerUsageLimit,
    totalRedemptions,
    perVendorRedemptionLimit,
    autoApplyDiscount,
    couponCode,
    stackWithOtherOffer,
    featuredCamping,
  ] = form.watch([
    "name",
    "description",
    "type",
    "bannerImage",
    "discountType",
    "discountAmount",
    "startDate",
    "endDate",
    "startTime",
    "endTime",
    "timezone",
    "vendorEligibilityType",
    "participationMode",
    "productEligibilityType",
    "maxProductPerVendor",
    "maxParticipatingVendor",
    "minimumOrderValue",
    "maximumDiscount",
    "customerUsageLimit",
    "totalRedemptions",
    "perVendorRedemptionLimit",
    "autoApplyDiscount",
    "couponCode",
    "stackWithOtherOffer",
    "featuredCamping",
  ])

  const discountLabel =
    discountType === "PERCENTAGE"
      ? `${discountAmount || 0}% OFF`
      : `Rs. ${discountAmount || 0} OFF`

  return (
    <div className="sticky top-6 space-y-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
          Live Preview
        </span>
        {featuredCamping && (
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
            Featured
          </span>
        )}
      </div>

      <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-100">
        {bannerImage ? (
          <img
            src={bannerImage}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
            No banner uploaded
          </div>
        )}
      </div>

      <div>
        <span className="text-xs font-semibold text-primary-500">{type}</span>
        <h3 className="mt-0.5 text-base font-bold text-gray-800">
          {name || "Untitled campaign"}
        </h3>
        {description && (
          <p className="mt-1 line-clamp-2 text-xs text-gray-500">
            {description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-purple-700">
        <Percent className="h-4 w-4" />
        <span className="text-sm font-bold">{discountLabel}</span>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-600">
        <Calendar className="h-3.5 w-3.5 shrink-0" />
        <span>
          {startDate} {startTime} &rarr; {endDate} {endTime} ({timezone})
        </span>
      </div>

      <div className="space-y-1.5 border-t border-gray-100 pt-3 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span>
            {VENDOR_ELIGIBILITY_LABEL[vendorEligibilityType] ??
              vendorEligibilityType}
          </span>
        </div>
        {participationMode && participationMode.length > 0 && (
          <p className="pl-5 text-[11px] text-gray-400">
            {participationMode
              .map((m) => PARTICIPATION_MODE_LABEL[m] ?? m)
              .join(", ")}
          </p>
        )}
        <div className="flex items-center gap-2">
          <Tag className="h-3.5 w-3.5 shrink-0" />
          <span>Products: {productEligibilityType}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-gray-100 pt-3 text-[11px] text-gray-600">
        <div>Max products/vendor: {maxProductPerVendor || "—"}</div>
        <div>Max vendors: {maxParticipatingVendor || "—"}</div>
        <div>Min order: {minimumOrderValue || "—"}</div>
        <div>Max discount: {maximumDiscount || "—"}</div>
        <div>Usage/customer: {customerUsageLimit ?? "—"}</div>
        <div>Total redemptions: {totalRedemptions ?? "—"}</div>
        <div className="col-span-2">
          Per-vendor limit: {perVendorRedemptionLimit ?? "—"}
        </div>
      </div>

      {(autoApplyDiscount || couponCode || stackWithOtherOffer) && (
        <div className="flex flex-wrap gap-1.5 border-t border-gray-100 pt-3">
          {autoApplyDiscount && <Badge label="Auto-applied" />}
          {couponCode && <Badge label="Coupon code" />}
          {stackWithOtherOffer && <Badge label="Stackable" />}
        </div>
      )}
    </div>
  )
}
