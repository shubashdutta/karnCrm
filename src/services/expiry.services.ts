import axiosInstance from "@/lib/axios-instance"

export const ExpiryService = {
  getExpryProduct: async () => {
    const res: any = await axiosInstance.get("product/expired", {
      params: {
        page: 1,
      },
    })

    return res?.data?.data
  },
}
