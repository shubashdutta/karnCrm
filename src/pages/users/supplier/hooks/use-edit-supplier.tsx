import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { SupplierFormSchemaType } from "../schema"
import type { ISupplierDetail } from "../type"
import { buildSupplierPayload } from "./use-add-supplier"

const useEditSupplier = (id: string, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editSupplier = async (data: SupplierFormSchemaType) => {
    const response = await axiosInstance.put(
      END_POINT.SUPPLIER.UPDATE.replace(":id", id),
      buildSupplierPayload(data),
      { headers: { "Content-Type": "multipart/form-data" } }
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<ISupplierDetail>,
    IApiErrorResponse,
    SupplierFormSchemaType
  >({
    mutationFn: editSupplier,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.suppliers] })
      toast.success(res?.message ?? "Supplier updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update supplier. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editSupplier: mutate,
  }
}

export default useEditSupplier
