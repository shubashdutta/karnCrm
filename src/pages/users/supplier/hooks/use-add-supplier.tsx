import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { SupplierFormSchemaType } from "../schema"
import type { ISupplierDetail } from "../type"

export const buildSupplierPayload = (data: SupplierFormSchemaType) => {
  const formData = new FormData()

  Object.entries(data).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item instanceof File) {
          formData.append(key, item)
        } else if (item !== undefined && item !== null) {
          formData.append(key, String(item))
        }
      })
    } else if (value instanceof File) {
      formData.append(key, value)
    } else if (value !== undefined && value !== null) {
      formData.append(key, String(value))
    }
  })

  return formData
}

const useAddSupplier = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addSupplier = async (data: SupplierFormSchemaType) => {
    const response = await axiosInstance.post(
      END_POINT.SUPPLIER.CREATE,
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
    mutationFn: addSupplier,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.suppliers] })
      toast.success(res?.message ?? "Supplier created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create supplier. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addSupplier: mutate,
  }
}

export default useAddSupplier
