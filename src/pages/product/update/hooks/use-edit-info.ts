import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"

import { z } from "zod"
import type { IProduct } from "../../type"
import type { EditProductBasicInfoSchemaType } from "../../schema"

export type ProductFormSchemaType = z.infer<EditProductBasicInfoSchemaType>
const buildPayload = (data: EditProductBasicInfoSchemaType) => ({
  categoryId: data?.categoryId,
  brandId: data?.brandId,
  productImage: data?.productImage ?? [],
  name: data?.productName,
  slug: data.slug,
  description: data.description,
  shortDescription: data.shortDescription ?? "",
  featured: data.featured ?? false,
  newArrival: data.newArrival ?? false,
})

interface IUseEditProductProps {
  productId: string
  onSuccess: () => void
  onClose: () => void
}

const useEditProduct = ({
  productId,
  onSuccess,
  onClose,
}: IUseEditProductProps) => {
  const queryClient = useQueryClient()

  const editProduct = async (data: EditProductBasicInfoSchemaType) => {
    const response = await axiosInstance.put(
      `${END_POINT.PRODUCT.UPDATE.replace(":id", productId)}?id=${productId}`,
      buildPayload(data)
    )
    return response.data
  }
  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IProduct>,
    IApiErrorResponse,
    EditProductBasicInfoSchemaType
  >({
    mutationFn: editProduct,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.products] })
      toast.success(res?.message ?? "Product updated successfully")
      onClose()
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update Product. Please try again."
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
