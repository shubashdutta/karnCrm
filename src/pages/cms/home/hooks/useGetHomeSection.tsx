import { useQuery } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IHomeRoot } from "../type"

// const useGetHomeSection = () => {
//   const { data, isLoading, error } = useQuery<
//     IApiResponseType<IHomeRoot> | null,
//     IApiErrorResponse
//   >({
//     queryKey: [KEYS.homeSection],
//     queryFn: async () => {
//       try {
//         const response: any = await axiosInstance.get(
//           END_POINT.CMS.HOME_SECTION
//         )
//         console.log("🚀 ~ useGetHomeSection ~ response:", response)
//         return response?.data
//       } catch (err) {
//         const status = (err as IApiErrorResponse)?.response?.status
//         if (status === 404) return null
//         throw err
//       }
//     },
//   })

//   return {
//     //@ts-ignore
//     data: data?.data?.[0] ?? null,
//     isLoading,
//     error,
//   }
// }

const useGetHomeSection = () => {
  const { data, isLoading, error } = useQuery<any, IApiErrorResponse>({
    queryKey: [KEYS.homeSection],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get(END_POINT.CMS.HOME_SECTION)
        console.log("🚀 ~ response.data:", response.data)
        return response.data
      } catch (err) {
        const status = (err as IApiErrorResponse)?.response?.status
        if (status === 404) return null
        throw err
      }
    },
  })

  const payload = data?.data ?? data
  const section = Array.isArray(payload)
    ? (payload[0] ?? null)
    : (payload ?? null)

  return {
    data: section as IHomeRoot | null,
    isLoading,
    error,
  }
}

export default useGetHomeSection
