import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { KEYS } from "@/constant/keys"
import { END_POINT } from "@/constant/end-point"

const useDeleteMedia = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()

  const deleteMediaData = async (ids: string | string[]) => {
    const response = await axiosInstance.delete(
      END_POINT.MEDIA_ATTACHMENT + "/" + ids.toString()
    )

    return response.data
  }

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteMediaData,
    onSuccess: (res) => {
      onSuccess?.()
      queryClient.invalidateQueries({ queryKey: [KEYS.media] })
      toast.success(res?.message || "Media deleted successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete Media. Please try again."
      )
    },
  })

  const deleteMedia = (ids: string | string[]) => {
    console.log("Calling deleteMedia with ids:", ids)
    mutate(ids)
  }

  return {
    isPending,
    deleteMedia,
  }
}

export default useDeleteMedia
