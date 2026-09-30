import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { IAttribute } from "../type"

const useGetAttributes = () => {
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search") ?? ""

  const getAttributes = async () => {
    const response = await axiosInstance.get<IApiResponseType<IAttribute[]>>(
      END_POINT.ATTRIBUTE.LIST,
      {
        params: { search: search || undefined },
      }
    )
    return response.data
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [KEYS.attributes, { search }],
    queryFn: getAttributes,
  })

  return {
    attributes: data?.data?.records ?? [],
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    paginationData: data?.pagination,
    isLoading: isLoading || isFetching,
    error,
  }
}

export default useGetAttributes
