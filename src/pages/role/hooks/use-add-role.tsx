import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { RoleFormSchemaType } from "../schema"
import type { IRole } from "../type"

const useAddRole = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addRole = async (data: RoleFormSchemaType) => {
    const response = await axiosInstance.post(END_POINT.ROLE.CREATE, data)
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IRole>,
    IApiErrorResponse,
    RoleFormSchemaType
  >({
    mutationFn: addRole,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.roles] })
      toast.success(res?.message ?? "Role created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create role. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addRole: mutate,
  }
}

export default useAddRole
