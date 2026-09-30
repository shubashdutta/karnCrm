import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IApiResponseType } from "@/lib/type"
import type { IUser } from "../type"

const useGetUsers = () => {
  const [searchParams] = useSearchParams()

  const search = searchParams.get("search") ?? ""
  const order = searchParams.get("order") ?? ""
  const page = searchParams.get("page") ?? "1"
  const perPage = searchParams.get("perPage") ?? "10"

  const getUsers = async () => {
    const response = await axiosInstance.get<IApiResponseType<IUser[]>>(
      END_POINT.USER.LIST,
      {
        params: {
          search: search || undefined,
          order: order || undefined,
          page,
          perPage,
        },
      }
    )
    return response.data
  }

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: [KEYS.users, { search, order, page, perPage }],
    queryFn: getUsers,
  })

  return {
    users: data?.data ?? [],
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    paginationData: data?.pagination,
    isLoading: isLoading || isFetching,
    error,
  }
}

export default useGetUsers
