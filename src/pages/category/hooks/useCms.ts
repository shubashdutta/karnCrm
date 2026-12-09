// import { CMSServie } from "@/services/cms.service"
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

// export const CMS_QUERY_KEY = ["CMS"] as const

// export const useGetCmsByPageType = (slug?: string) => {
//   return useQuery({
//     queryKey: [...CMS_QUERY_KEY, slug],
//     queryFn: () => CMSServie.getCmsData(slug!),
//     enabled: Boolean(slug),
//   })
// }

// export const useUploadCMSImage = () => {
//   const queryclinet = useQueryClient()
//   return useMutation({

//   })
// }

import { CMSServie } from "@/services/cms.service"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

export const CMS_QUERY_KEY = ["CMS"] as const

export const useGetCmsByPageType = (slug?: string) => {
  return useQuery({
    queryKey: [...CMS_QUERY_KEY, slug],
    queryFn: () => CMSServie.getCmsData(slug!),
    enabled: Boolean(slug),
  })
}

export const useUploadCMSImage = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (file: File): Promise<string> => {
      const url = await CMSServie.cmsImageUpload(file)
      if (!url) {
        throw new Error("Upload succeeded but no image URL was returned.")
      }
      return url
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEY })
    },
  })
}

export const CreateCMsPage = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ slug, payload }: { slug: string; payload: any }) =>
      CMSServie.postCmsData(slug, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: [...CMS_QUERY_KEY, variables.slug],
      })
      queryClient.invalidateQueries({ queryKey: CMS_QUERY_KEY })
    },
  })
}
