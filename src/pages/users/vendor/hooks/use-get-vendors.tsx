import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { IVendor } from "../type"

const useGetVendors = () => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search") ?? ""

  const getVendors = async () => {
    const response = await axiosInstance.get<IApiResponseType<IVendor[]>>(
      END_POINT.VENDOR.LIST,
      {
        params: { search: search || undefined },
      }
    )
    return response.data
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [KEYS.vendors, { search }],
    queryFn: getVendors,
  })

  return {
    vendors: data?.data ?? [],
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    paginationData: data?.pagination,
    isLoading: isLoading || isFetching,
    error,
  }
}

export default useGetVendors
