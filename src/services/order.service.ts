import axiosInstance from "@/lib/axios-instance"

export const orderService = {
  getOrderList: async () => {
    const res: any = await axiosInstance.get("orders", {
      params: {
        page: 1,
        status: "ACTIVE",
      },
    })

    return res
  },
}
