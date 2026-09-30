import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { UserFormSchemaType } from "../schema"
import type { IUser } from "../type"

const useAddUser = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addUser = async (data: UserFormSchemaType) => {
    const response = await axiosInstance.post(END_POINT.USER.CREATE, data)
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IUser>,
    IApiErrorResponse,
    UserFormSchemaType
  >({
    mutationFn: addUser,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.users] })
      toast.success(res?.message ?? "User created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create user. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addUser: mutate,
  }
}

export default useAddUser
