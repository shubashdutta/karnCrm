import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { KEYS } from "@/constant/keys"
import { END_POINT } from "@/constant/end-point"

const useDeleteSupplier = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()

  const deleteSupplierData = async (ids: string | string[]) => {
    const payload = { ids: Array.isArray(ids) ? ids : [ids] }
    const response = await axiosInstance.delete(
      END_POINT.SUPPLIER.BULK_DELETE,
      { data: payload }
    )
    return response.data
  }

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteSupplierData,
    onSuccess: (res) => {
      onSuccess?.()
      queryClient.invalidateQueries({ queryKey: [KEYS.suppliers] })
      toast.success(res?.message || "Supplier deleted successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete supplier. Please try again."
      )
    },
  })

  const deleteSupplier = (ids: string | string[]) => {
    mutate(ids)
  }

  return {
    isPending,
    deleteSupplier,
  }
}

export default useDeleteSupplier
