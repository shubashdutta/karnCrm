import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { VendorFormSchemaType } from "../schema"
import type { IVendor } from "../type"
import uploadImage from "@/hooks/use-upload-image"

const resolveFileUrl = async (value: File | string) => {
  return value instanceof File ? await uploadImage(value) : value
}

const buildPayload = async (data: VendorFormSchemaType) => {
  const [logo, registrationCertificate, panCard] = await Promise.all([
    resolveFileUrl(data.logo),
    resolveFileUrl(data.documents.registrationCertificate),
    resolveFileUrl(data.documents.panCard),
  ])

  return {
    businessName: data.businessName,
    businessEmail: data.businessEmail,
    businessPhone: data.businessPhone,
    category: data.category,
    address: data.address,
    logo,
    businessRegistrationNumber: data.businessRegistrationNumber,
    panNumber: data.panNumber,
    documents: {
      registrationCertificate,
      panCard,
    },
  }
}

const useEditVendor = (vendor: IVendor, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editVendor = async (data: VendorFormSchemaType) => {
    const payload = await buildPayload(data)
    const response = await axiosInstance.put(
      END_POINT.VENDOR.UPDATE.replace(":id", vendor.id),
      payload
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
