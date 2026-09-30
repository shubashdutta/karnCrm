import { useQuery } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { IProduct } from "../type"

const useGetProductDetail = () => {
  const { id } = useParams<{ id: string }>()

  const getProduct = async () => {
    const response = await axiosInstance.get<IApiResponseType<IProduct>>(
      END_POINT.PRODUCT.DETAIL.replace(":id", id ?? "")
    )
    return response.data
  }

  const { data, isLoading, error } = useQuery({
    queryKey: [KEYS.products, id],
    queryFn: getProduct,
    enabled: Boolean(id),
  })

  return {
    product: data?.data,
    isLoading,
    error,
  }
}

export default useGetProductDetail
