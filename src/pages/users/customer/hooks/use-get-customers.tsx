import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { ICustomer } from "../type"

const useGetCustomers = () => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search") ?? ""

  const getCustomers = async () => {
    const response = await axiosInstance.get<IApiResponseType<ICustomer[]>>(
      END_POINT.CUSTOMER.LIST,
      {
        params: { search: search || undefined },
      }
    )
    return response.data
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [KEYS.customers, { search }],
    queryFn: getCustomers,
  })

  return {
    data: data,
    isLoading: isLoading || isFetching,
    error,
  }
}

export default useGetCustomers
