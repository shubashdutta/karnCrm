import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { useQuery } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IVendor } from "../type"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"

const useGetVendorDetail = (id: string) => {
  const { data, isLoading, error } = useQuery<
    IApiResponseType<IVendor>,
    IApiErrorResponse
  >({
    queryKey: [KEYS.vendors, id],
    queryFn: async () => {
      const response = await axiosInstance.get(
        END_POINT.VENDOR.DETAIL.replace(":id", id)
      )
      return response.data
    },
    enabled: Boolean(id),
  })

  return {
    data: data?.data,
    isLoading,
    error,
  }
}

export default useGetVendorDetail
