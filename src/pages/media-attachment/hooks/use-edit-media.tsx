import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { MediaFormSchemaType } from "../schema"
import type { IMedia } from "../type"

const buildPayload = (data: MediaFormSchemaType) => {
  const formData = new FormData()
  formData.append("name", data.fileName)
  formData.append("extension", data.extension)
  formData.append("mimeType", data.mimeType)
  formData.append("path", data.path)
  formData.append("type", data.type)
  formData.append("url", data.url)
  formData.append("size", String(data.size))
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  if (data.logo instanceof File) formData.append("logo", data.logo)

  return formData
}

const useEditMedia = (Media: IMedia, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editMedia = async (data: MediaFormSchemaType) => {
    const response = await axiosInstance.put(
      END_POINT.MEDIA_ATTACHMENT + "/" + Media.id,
      buildPayload(data),
      { headers: { "Content-Type": "multipart/form-data" } }
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IMedia>,
    IApiErrorResponse,
    MediaFormSchemaType
  >({
    mutationFn: editMedia,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.media] })
      toast.success(res?.message ?? "Media updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update Media. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editMedia: mutate,
  }
}

export default useEditMedia
