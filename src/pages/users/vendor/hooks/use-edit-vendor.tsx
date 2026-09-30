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

const useEditVendor = (vendor: IVendor, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editVendor = async (data: VendorFormSchemaType) => {
    const response = await axiosInstance.put(
      END_POINT.VENDOR.UPDATE.replace(":id", vendor.id),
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
    mutationFn: editVendor,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.vendors] })
      toast.success(res?.message ?? "Vendor updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update vendor. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editVendor: mutate,
  }
}

export default useEditVendor
