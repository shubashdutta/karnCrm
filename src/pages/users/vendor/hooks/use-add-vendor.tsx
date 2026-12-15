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

const useAddVendor = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addVendor = async (data: VendorFormSchemaType) => {
    const payload = await buildPayload(data)
    const response = await axiosInstance.post(END_POINT.VENDOR.CREATE, payload)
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
