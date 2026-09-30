import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { KEYS } from "@/constant/keys"
import { END_POINT } from "@/constant/end-point"

const useDeleteAttribute = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()

  const deleteAttributeData = async (id: string | string[]) => {
    // const payload = { id: Array.isArray(id) ? id : [id] }
    const payload = id
    const response = await axiosInstance.delete(
      `${END_POINT.ATTRIBUTE.DELETE}`.replace(":id", String(id)),
      { data: payload }
    )
    return response.data
  }

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteAttributeData,
    onSuccess: (res) => {
      onSuccess?.()
      queryClient.invalidateQueries({ queryKey: [KEYS.attributes] })
      toast.success(res?.message || "Attribute deleted successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete attribute. Please try again."
      )
    },
  })

  const deleteAttribute = (id: string | string[]) => {
    mutate(id)
  }

  return {
    isPending,
    deleteAttribute,
  }
}

export default useDeleteAttribute
