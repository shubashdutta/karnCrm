import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useParams } from "react-router-dom"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { ProductFormSchemaType } from "../schema"
import { uploadImages } from "@/hooks/use-upload-images"
import { buildProductPayload } from "./use-add-product"

const useEditProduct = (onSuccess: () => void) => {
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient()

  const editProduct = async (data: ProductFormSchemaType) => {
    // Same upload logic as create: pending Files get uploaded, existing
    // URL strings pass through as-is. Anything the user removed via
    // InputMultiFile simply isn't in data.productImage anymore, so no
    // separate "removed images" diff is needed here.
    const pendingFiles = data.productImage.filter(
      (img): img is File => img instanceof File
    )
    const alreadyUploaded = data.productImage.filter(
      (img): img is string => typeof img === "string"
    )
    const newlyUploadedUrls =
      pendingFiles.length > 0 ? await uploadImages(pendingFiles) : []

    const uploadedImageUrls = [...alreadyUploaded, ...newlyUploadedUrls]

    // NOTE: assumes UPDATE accepts the same nested shape CREATE does — the
    // one difference I can actually see (vendorListing singular vs the GET
    // response's vendorListings plural) is unconfirmed either way. Verify
    // against the backend if this 400s.
    const response = await axiosInstance.put(
      END_POINT.PRODUCT.UPDATE.replace(":id", id ?? ""),
      buildProductPayload(data, uploadedImageUrls)
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<unknown>,
    IApiErrorResponse,
    ProductFormSchemaType
  >({
    mutationFn: editProduct,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.products] })
      queryClient.invalidateQueries({ queryKey: [KEYS.products, id] })
      toast.success(res?.message ?? "Product updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update product. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editProduct: mutate,
  }
}

export default useEditProduct
