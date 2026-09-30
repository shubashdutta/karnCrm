import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { UserFormSchemaType } from "../schema"
import type { IUser } from "../type"

const useEditUser = (user: IUser, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editUser = async (data: UserFormSchemaType) => {
    const response = await axiosInstance.put(
      END_POINT.USER.UPDATE.replace(":id", user.id),
      data
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IUser>,
    IApiErrorResponse,
    UserFormSchemaType
  >({
    mutationFn: editUser,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.users] })
      toast.success(res?.message ?? "User updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update user. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editUser: mutate,
  }
}

export default useEditUser
