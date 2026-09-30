import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { VendorFormSchemaType } from "../schema"
import type { IVendor } from "../type"

const buildPayload = (data: VendorFormSchemaType) => {
  const formData = new FormData()
  Object.entries(data).forEach(([key, value]) => {
    if (value instanceof File) {
      formData.append(key, value)
    } else if (value !== undefined && value !== null) {
      formData.append(key, String(value))
    }
  })
  return formData
}

const useAddVendor = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addVendor = async (data: VendorFormSchemaType) => {
    const response = await axiosInstance.post(
      END_POINT.VENDOR.CREATE,
      buildPayload(data),
      { headers: { "Content-Type": "multipart/form-data" } }
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IVendor>,
    IApiErrorResponse,
    VendorFormSchemaType
  >({
    mutationFn: addVendor,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.vendors] })
      toast.success(res?.message ?? "Vendor created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create vendor. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addVendor: mutate,
  }
}

export default useAddVendor
