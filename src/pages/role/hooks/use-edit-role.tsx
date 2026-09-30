import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { RoleFormSchemaType } from "../schema"
import type { IRole } from "../type"

const useEditRole = (role: IRole, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editRole = async (data: RoleFormSchemaType) => {
    const response = await axiosInstance.put(
      END_POINT.ROLE.UPDATE.replace(":id", role.id),
      data
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IRole>,
    IApiErrorResponse,
    RoleFormSchemaType
  >({
    mutationFn: editRole,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.roles] })
      toast.success(res?.message ?? "Role updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update role. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editRole: mutate,
  }
}

export default useEditRole
