import axiosInstance from "@/lib/axios-instance"

export const CMSServie = {
  getCmsData: async (slug: string) => {
    const res = await axiosInstance.get(`/cms/${slug}`)
    return res?.data.data
  },
  postCmsData: async (slug: string, paylaod: any) => {
    const res = await axiosInstance.post(`/cms/${slug}`, paylaod)
    return res
  },

  cmsImageUpload: async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)

    const res: any = await axiosInstance.post("/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })

    const url =
      typeof res === "string"
        ? res
        : (res?.data?.data?.url ??
          res?.data?.url ??
          res?.data?.data ??
          res?.data ??
          "")

    return url
  },
}
