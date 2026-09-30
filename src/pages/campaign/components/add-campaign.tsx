// import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
// import ExtendedForm from "@/components/extended-components/extended-form"
// import useAddCampaign from "../hooks/use-add-campaign"
// import { CampaignForm } from "./campaign-form"
// import { CampaignFormSchema, type CampaignFormSchemaType } from "../schema"
// import { useCampaignStep } from "../hooks/use-campaign-step"

// const AddCampaign = () => {
//   const form = useForm<CampaignFormSchemaType>({
//     //@ts-ignore
//     resolver: zodResolver(CampaignFormSchema),
//     defaultValues: {
//       name: "",
//       slug: "",
//       description: "",
//       type: "FESTIVAL",
//       bannerImage: "",
//       bannerThumbnail: "",

//       offerType: "PERCENTAGE_DISCOUNT",
//       autoApplyDiscount: false,
//       stackWithOtherOffer: false,
//       couponCode: false,
//       featuredCamping: false,

//       vendorEligibilityType: "ALL",
//       participationMode: undefined,
//       maxProductPerVendor: 0,
//       maxParticipatingVendor: 0,

//       discountType: "PERCENTAGE",
//       discountAmount: 5,
//       productEligibilityType: "ALL",

//       startDate: new Date().toISOString().split("T")[0],
//       endDate: new Date().toISOString().split("T")[0],
//       startTime: new Date().toISOString().split("T")[1].substring(0, 5),
//       endTime: new Date().toISOString().split("T")[1].substring(0, 5),
//       timezone: "UTC",

//       minimumOrderValue: 0,
//       maximumDiscount: 100,
//       customerUsageLimit: undefined,
//       totalRedemptions: undefined,
//       perVendorRedemptionLimit: undefined,

//       termsAndConditions: "",
//       termsAndConditionsFiles: undefined,
//     },
//   })

//   const { step, isFirstStep, isLastStep, nextStep, previousStep } =
//     //@ts-ignore
//     useCampaignStep(form)

//   const { addCampaign, isPending } = useAddCampaign(() => {
//     form.reset()
//   })

//   const handleSubmit = (data: CampaignFormSchemaType) => {
//     // nextStep already blocks this from firing on non-last steps
//     // since submitBtnType is "button" until isLastStep
//     addCampaign(data)
//   }

//   return (
//     <ExtendedForm
//       //@ts-ignore
//       form={form}
//       onSubmit={handleSubmit}
//       onClick={nextStep}
//       onClose={previousStep}
//       submitText={isLastStep ? "Create" : "Next"}
//       cancelText={isFirstStep ? "Cancel" : "Back"}
//       submitBtnType={isLastStep ? "submit" : "button"}
//       isSubmitting={isLastStep && isPending}
//     >
//       <CampaignForm step={step} />
//     </ExtendedForm>
//   )
// }

// export default AddCampaign

// features/campaign/components/add-campaign.tsx
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom" // LOOK HERE: swap for your router
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddCampaign from "../hooks/use-add-campaign"
import { CampaignForm } from "./campaign-form"
import { CampaignFormSchema, type CampaignFormSchemaType } from "../schema"
import { useCampaignStep } from "../hooks/use-campaign-step"
import AddCampaignProducts from "./add-campaign-products"
import type { ICampaign } from "../type"

const AddCampaign = () => {
  const navigate = useNavigate()
  const [createdCampaign, setCreatedCampaign] = useState<ICampaign | null>(null)

  const form = useForm<CampaignFormSchemaType>({
    //@ts-ignore
    resolver: zodResolver(CampaignFormSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      type: "FESTIVAL",
      bannerImage: "",
      bannerThumbnail: "",
      offerType: "PERCENTAGE_DISCOUNT",
      autoApplyDiscount: false,
      stackWithOtherOffer: false,
      couponCode: false,
      featuredCamping: false,
      vendorEligibilityType: "ALL",
      participationMode: undefined,
      maxProductPerVendor: 0,
      maxParticipatingVendor: 0,
      discountType: "PERCENTAGE",
      discountAmount: 5,
      productEligibilityType: "ALL",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      startTime: new Date().toISOString().split("T")[1].substring(0, 5),
      endTime: new Date().toISOString().split("T")[1].substring(0, 5),
      timezone: "UTC",
      minimumOrderValue: 0,
      maximumDiscount: 100,
      customerUsageLimit: undefined,
      totalRedemptions: undefined,
      perVendorRedemptionLimit: undefined,
      termsAndConditions: "",
      termsAndConditionsFiles: undefined,
    },
  })

  const { step, isFirstStep, isLastStep, nextStep, previousStep } =
    //@ts-ignore
    useCampaignStep(form)

  const { addCampaign, isPending } = useAddCampaign((campaign) => {
    setCreatedCampaign(campaign)
  })

  const handleSubmit = (data: CampaignFormSchemaType) => {
    addCampaign(data)
  }

  // Phase 2: campaign exists, now attach products
  if (createdCampaign) {
    return (
      <AddCampaignProducts
        campaignId={createdCampaign.id}
        onDone={() => navigate(`/campaigns/${createdCampaign.id}`)}
      />
    )
  }

  // Phase 1: build the campaign shell
  return (
    <ExtendedForm
      //@ts-ignore
      form={form}
      onSubmit={handleSubmit}
      onClick={nextStep}
      onClose={previousStep}
      submitText={isLastStep ? "Create" : "Next"}
      cancelText={isFirstStep ? "Cancel" : "Back"}
      submitBtnType={isLastStep ? "submit" : "button"}
      isSubmitting={isLastStep && isPending}
    >
      <CampaignForm step={step} />
    </ExtendedForm>
  )
}

export default AddCampaign
