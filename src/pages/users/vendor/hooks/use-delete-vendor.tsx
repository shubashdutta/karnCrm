import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { KEYS } from "@/constant/keys"
import { END_POINT } from "@/constant/end-point"

const useDeleteVendor = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()

  const deleteVendorData = async (ids: string | string[]) => {
    const payload = { ids: Array.isArray(ids) ? ids : [ids] }
    const response = await axiosInstance.delete(END_POINT.VENDOR.BULK_DELETE, {
      data: payload,
    })
    return response.data
  }

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteVendorData,
    onSuccess: (res) => {
      onSuccess?.()
      queryClient.invalidateQueries({ queryKey: [KEYS.vendors] })
      toast.success(res?.message || "Vendor deleted successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete vendor. Please try again."
      )
    },
  })

  const deleteVendor = (ids: string | string[]) => {
    mutate(ids)
  }

  return {
    isPending,
    deleteVendor,
  }
}

export default useDeleteVendor
