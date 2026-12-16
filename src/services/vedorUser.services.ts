import axiosInstance from "@/lib/axios-instance"

export interface CreateVendorUserPayload {
  name: string
  email: string
  phone: string
}

export const VendorService = {
  createVendorUser: async (id: string, payload: CreateVendorUserPayload) => {
    const res = await axiosInstance.post(`/vendor/${id}/account`, payload)
    return res.data
  },
}
