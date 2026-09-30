import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { ISupplier } from "../type"

const useGetSuppliers = () => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search") ?? ""

  const getSuppliers = async () => {
    const response = await axiosInstance.get<IApiResponseType<ISupplier[]>>(
      END_POINT.SUPPLIER.LIST,
      {
        params: { search: search || undefined },
      }
    )
    return response.data
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [KEYS.suppliers, { search }],
    queryFn: getSuppliers,
  })

  return {
    suppliers: data?.data ?? [],
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    paginationData: data?.pagination,
    isLoading: isLoading || isFetching,
    error,
  }
}

export default useGetSuppliers
