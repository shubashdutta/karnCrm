// //@ts-nocheck
// import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
// import ExtendedForm from "@/components/extended-components/extended-form"
// import { HomeSectionFormSchema, type HomeSectionFormSchemaType } from "./schema"

// import type { IHomeSection } from "./type"
// import useGetHomeSection from "./hooks/useGetHomeSection"
// import useAddHomeSection from "./hooks/useAddHomeSection"
// import useEditHomeSection from "./hooks/useEditHomeSection"
// import { HomeSectionForm } from "./components/home-section"
// import HeroSectionPage from "@/components/AdminPanel/HeroSectionPage"

// const HomeSectionPage = () => {
//   const { data: homeSection, isLoading, error } = useGetHomeSection()

//   if (isLoading) {
//     return (
//       <div className="p-6 text-sm text-gray-500">Loading home section…</div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="p-6 text-sm text-red-500">
//         Couldn't load the home section.
//       </div>
//     )
//   }

//   // homeSection is undefined the very first time this page runs — that's
//   // valid, it just means the singleton instance hasn't been created yet.
//   return <HomeSectionPageForm homeSection={homeSection} />
// }

// function HomeSectionPageForm({ homeSection }: { homeSection?: IHomeSection }) {
//   const isEditing = Boolean(homeSection?.id)

//   const form = useForm<HomeSectionFormSchemaType>({
//     resolver: zodResolver(HomeSectionFormSchema),
//     defaultValues: {
//       sectionName: homeSection?.sectionName ?? "",
//       heroText: homeSection?.heroText ?? "",
//       marketPlaceText: (homeSection?.marketPlaceText ?? []).map((value) => ({
//         value,
//       })),
//       supportingText: (homeSection?.supportingText ?? []).map((value) => ({
//         value,
//       })),
//       marketPlace: (homeSection?.marketPlace ?? []).map((value) => ({
//         value,
//       })),
//       sectionSubtitle: homeSection?.sectionSubtitle ?? "",
//       sectionImage: homeSection?.sectionImage ?? "",
//       services: homeSection?.services ?? [],
//     },
//   })

//   const { addHomeSection, isPending: isAdding } = useAddHomeSection(() => {
//     form.reset(form.getValues())
//   })

//   const { data, isLoading } = useGetHomeSection()
//   console.log("🚀 ~ HomeSectionPageForm ~ data:", data)

//   const { editHomeSection, isPending: isSaving } = useEditHomeSection(
//     homeSection?.id ?? "",
//     () => {
//       form.reset(form.getValues())
//     }
//   )

//   const handleSubmit = (data: HomeSectionFormSchemaType) => {
//     if (isEditing) {
//       editHomeSection(data)
//     } else {
//       addHomeSection(data)
//     }
//   }

//   return data ? (
//     <HeroSectionPage
//       sections={data ? [data] : []}
//       isLoading={isLoading}
//       onEdit={(row) => {
//         // open edit form / populate HomeSectionPageForm
//       }}
//     />
//   ) : (
//     <ExtendedForm
//       form={form}
//       onSubmit={handleSubmit}
//       submitBtnType="submit"
//       submitText={isEditing ? "Save Changes" : "Create"}
//       isSubmitting={isEditing ? isSaving : isAdding}
//     >
//       <HomeSectionForm />
//     </ExtendedForm>
//   )
// }

// export default HomeSectionPage

//@ts-nocheck
import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { HomeSectionFormSchema, type HomeSectionFormSchemaType } from "./schema"

import type { IHomeSection } from "./type"
import useGetHomeSection from "./hooks/useGetHomeSection"
import useAddHomeSection from "./hooks/useAddHomeSection"
import useEditHomeSection from "./hooks/useEditHomeSection"
import { CMS_PAGE_TYPE_OPTIONS } from "./components/home-section"
import NavTab from "@/components/common/NavTabs"
import { useGetCmsByPageType } from "@/pages/category/hooks/useCms"
import CmsFromPage from "@/components/AdminPanel/CmsFromPage"

const HomeSectionPage = () => {
  const { data: homeSection, isLoading, error } = useGetHomeSection()

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-gray-500">Loading home section…</div>
    )
  }

  if (error) {
    return (
      <div className="p-6 text-sm text-red-500">
        Couldn't load the home section.
      </div>
    )
  }

  return <HomeSectionPageForm homeSection={homeSection} />
}

function HomeSectionPageForm({ homeSection }: { homeSection?: IHomeSection }) {
  const [activeType, setActiveType] = useState<string>("home")
  const isEditing = Boolean(homeSection?.id)

  const form = useForm<HomeSectionFormSchemaType>({
    resolver: zodResolver(HomeSectionFormSchema),
    defaultValues: {
      sectionName: homeSection?.sectionName ?? "",
      heroText: homeSection?.heroText ?? "",
      marketPlaceText: (homeSection?.marketPlaceText ?? []).map((value) => ({
        value,
      })),
      supportingText: (homeSection?.supportingText ?? []).map((value) => ({
        value,
      })),
      marketPlace: (homeSection?.marketPlace ?? []).map((value) => ({
        value,
      })),
      sectionSubtitle: homeSection?.sectionSubtitle ?? "",
      sectionImage: homeSection?.sectionImage ?? "",
      services: homeSection?.services ?? [],
    },
  })

  const { addHomeSection } = useAddHomeSection(() => {
    form.reset(form.getValues())
  })

  const { editHomeSection } = useEditHomeSection(homeSection?.id ?? "", () => {
    form.reset(form.getValues())
  })

  const handleSubmit = (values: HomeSectionFormSchemaType) => {
    if (isEditing) {
      editHomeSection(values)
    } else {
      addHomeSection(values)
    }
  }

  const watchedPageType = useWatch({
    control: form.control,
    name: "CMS_PAGE_TYPE" as never,
  }) as string | undefined

  const slugToFetch = watchedPageType || activeType || "home"
  const { data: cmsData, isLoading: isLoadingCms } =
    useGetCmsByPageType(slugToFetch)

  const cmsObject =
    cmsData && typeof cmsData === "object" && "data" in cmsData && cmsData.data
      ? cmsData.data
      : cmsData

  const handleTabChange = (val: string) => {
    setActiveType(val)
    form.setValue("CMS_PAGE_TYPE" as never, val as never, {
      shouldDirty: true,
    })
  }

  return (
    <div className="space-y-6">
      <NavTab
        items={CMS_PAGE_TYPE_OPTIONS}
        activeTab={watchedPageType || activeType}
        onTabChange={handleTabChange}
        variant="pill"
      />

      {isLoadingCms ? (
        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-6 text-sm text-[#143625]/70">
          Loading {slugToFetch} CMS data…
        </div>
      ) : (
        <CmsFromPage
          data={cmsObject}
          pageType={slugToFetch}
          onSubmit={(payload) => {
            console.log("Ready to send to backend:", payload)
            // e.g. saveCmsMutation(payload)
          }}
        />
      )}
    </div>
  )
}

export default HomeSectionPage
