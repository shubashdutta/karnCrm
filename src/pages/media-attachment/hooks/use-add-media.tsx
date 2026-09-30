import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { MediaFormSchemaType } from "../schema"
import type { IMedia } from "../type"

// "fileName": "product-image.png",
// "originalName": "product-image.png",
// "url": "/uploads/media/product-image.png",
// "path": "uploads/media/product-image.png",
// "type": "IMAGE",
// "mimeType": "image/png",
// "extension": "png",
// "size": 102400

const useAddMedia = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addMedia = async (data: MediaFormSchemaType) => {
    const response = await axiosInstance.post(END_POINT.MEDIA_ATTACHMENT, data)
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IMedia>,
    IApiErrorResponse,
    MediaFormSchemaType
  >({
    mutationFn: addMedia,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.media] })
      toast.success(res?.message ?? "Media created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create Media. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addMedia: mutate,
  }
}

export default useAddMedia
