import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { useQuery } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IProduct } from "../../type"

const useGetProductDetail = (id: string) => {
  const { data, isLoading, error } = useQuery<
    IApiResponseType<IProduct>,
    IApiErrorResponse
  >({
    queryKey: [KEYS.products, id],
    queryFn: async () => {
      const response = await axiosInstance.get(
        END_POINT.PRODUCT.DETAIL.replace(":id", id)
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

export default useGetProductDetail
