// import { InputField } from "@/components/extended-components/extended-input"
// import { InputTextarea } from "@/components/extended-components/input-textarea"
// import { InputUploadImage } from "@/components/extended-components/input-upload-image"
// import uploadImage from "@/hooks/use-upload-image"
// import { DynamicTextList } from "./dynamic-text-list"
// import { ServicesSection } from "./services-section"
// import type { HomeSectionFormSchemaType } from "../schema"
// import InputSelect from "@/components/extended-components/input-select"
// import { useGetCmsByPageType } from "@/pages/category/hooks/useCms"

// export function HomeSectionForm() {
//   const {} = useGetCmsByPageType()
//   const CMS_PAGE_TYPE_OPTIONS = [
//     { label: "Home Hero Section", value: "HOME_HERO_SECTION" },
//     { label: "About Us", value: "ABOUT_US" },
//     { label: "Home", value: "home" },
//     { label: "About", value: "about" },
//     { label: "Blogs", value: "blogs" },
//     { label: "Gallery", value: "gallery" },
//     { label: "FAQs", value: "faqs" },
//     { label: "Contact", value: "contact" },
//     { label: "Subscribers", value: "subscribers" },
//     { label: "Testimonials", value: "testimonials" },
//     { label: "Seller Home", value: "seller_home" },
//     { label: "General Setting", value: "general_setting" },
//     { label: "Policy Setting", value: "policy_setting" },
//   ]
//   return (
//     <div className="space-y-6">
//       <div>
//         <h2 className="text-lg font-bold text-gray-800">Web site Managemnt</h2>
//         <p className="text-xs text-gray-400">
//           Manage the homepage hero banner and service highlights
//         </p>
//       </div>

//       <InputField<HomeSectionFormSchemaType>
//         name="sectionName"
//         label="Section Name"
//         placeholder="Home Hero Section"
//       />

//       <InputSelect
//         name="CMS_PAGE_TYPE"
//         title="Page Type"
//         placeholder="Home Hero Section"
//         options={CMS_PAGE_TYPE_OPTIONS}
//       />
//       <InputField<HomeSectionFormSchemaType>
//         name="heroText"
//         label="Hero Text"
//         placeholder="Build your business with our marketplace"
//       />

//       <InputTextarea<HomeSectionFormSchemaType>
//         name="sectionSubtitle"
//         label="Section Subtitle"
//         placeholder="Everything you need in one place"
//       />

//       <InputUploadImage<HomeSectionFormSchemaType>
//         name="sectionImage"
//         title="Section Banner"
//         onUpload={uploadImage}
//       />

//       <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//         <DynamicTextList
//           name="marketPlaceText"
//           label="Marketplace Text"
//           placeholder="e.g. Trusted Marketplace"
//         />
//         <DynamicTextList
//           name="supportingText"
//           label="Supporting Text"
//           placeholder="e.g. Quality Products"
//         />
//         <DynamicTextList
//           name="marketPlace"
//           label="Marketplace Roles"
//           placeholder="e.g. Vendor"
//         />
//       </div>

//       <div className="border-t border-gray-100 pt-6">
//         <ServicesSection />
//       </div>
//     </div>
//   )
// }

import { useWatch } from "react-hook-form"
import { InputField } from "@/components/extended-components/extended-input"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import { InputUploadImage } from "@/components/extended-components/input-upload-image"
import uploadImage from "@/hooks/use-upload-image"
import { DynamicTextList } from "./dynamic-text-list"
import { ServicesSection } from "./services-section"
import type { HomeSectionFormSchemaType } from "../schema"
import InputSelect from "@/components/extended-components/input-select"
import { useGetCmsByPageType } from "@/pages/category/hooks/useCms"

export const CMS_PAGE_TYPE_OPTIONS = [
  { label: "Home", value: "home" },
  { label: "About", value: "about" },
  { label: "Blogs", value: "blogs" },
  // { label: "Gallery", value: "gallery" },
  { label: "FAQs", value: "faqs" },
  { label: "Contact", value: "contact" },
  { label: "Subscribers", value: "subscribers" },
  { label: "Testimonials", value: "testimonials" },
  // { label: "Seller Home", value: "seller_home" },
  { label: "General Setting", value: "general_setting" },
  { label: "Policy Setting", value: "policy_setting" },
]

export function HomeSectionForm() {
  const selectedPageType = useWatch<HomeSectionFormSchemaType>({
    name: "CMS_PAGE_TYPE" as never,
  }) as string | undefined

  const { data: cmsData, isLoading: isLoadingCms } =
    useGetCmsByPageType(selectedPageType)
  console.log("🚀 ~ HomeSectionForm ~ cmsData:", cmsData)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-800">Web site Managemnt</h2>
        <p className="text-xs text-gray-400">
          Manage the homepage hero banner and service highlights
        </p>
      </div>

      <InputField<HomeSectionFormSchemaType>
        name="sectionName"
        label="Section Name"
        placeholder="Home Hero Section"
      />

      <InputSelect<HomeSectionFormSchemaType>
        name={"CMS_PAGE_TYPE" as never}
        title="Page Type"
        placeholder="Home Hero Section"
        options={CMS_PAGE_TYPE_OPTIONS}
      />

      <InputField<HomeSectionFormSchemaType>
        name="heroText"
        label="Hero Text"
        placeholder="Build your business with our marketplace"
      />

      <InputTextarea<HomeSectionFormSchemaType>
        name="sectionSubtitle"
        label="Section Subtitle"
        placeholder="Everything you need in one place"
      />

      <InputUploadImage<HomeSectionFormSchemaType>
        name="sectionImage"
        title="Section Banner"
        onUpload={uploadImage}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <DynamicTextList
          name="marketPlaceText"
          label="Marketplace Text"
          placeholder="e.g. Trusted Marketplace"
        />
        <DynamicTextList
          name="supportingText"
          label="Supporting Text"
          placeholder="e.g. Quality Products"
        />
        <DynamicTextList
          name="marketPlace"
          label="Marketplace Roles"
          placeholder="e.g. Vendor"
        />
      </div>

      <div className="border-t border-gray-100 pt-6">
        <ServicesSection />
      </div>
    </div>
  )
}
