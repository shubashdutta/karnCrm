import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IVariant } from "../../type"
import type { EditProductVariantSchemaType } from "../../schema"

const buildPayload = (
  data: EditProductVariantSchemaType,
  productId: string
) => ({
  productId: productId,
  barcode: data?.barcode,
  manufacturerSku: data?.manufacturerSku,
  weight: String(data?.weight ?? 0),
  varientImage: data?.variantImage ?? [],
  isDefault: data?.isDefault ?? false,
})

const useEditProductVariant = () => {
  const queryClient = useQueryClient()

  const editVariant = async ({
    data,
    productId,
  }: {
    data: EditProductVariantSchemaType
    productId: string
  }) => {
    const response = await axiosInstance.put(
      `${END_POINT.PRODUCT.productVariant.replace(":id", productId)}`,
      buildPayload(data, productId)
    )
    return response.data
  }

  const { mutateAsync, isPending } = useMutation<
    IApiResponseType<IVariant>,
    IApiErrorResponse,
    { data: EditProductVariantSchemaType; productId: string }
  >({
    mutationFn: editVariant,
  })

  const editAllVariants = async (
    variants: EditProductVariantSchemaType[],
    productId: string
  ) => {
    const results = await Promise.allSettled(
      variants.map((data) => mutateAsync({ data, productId }))
    )
    queryClient.invalidateQueries({ queryKey: [KEYS.products] })
    return results
  }

  return {
    editAllVariants,
    isPending,
  }
}

export default useEditProductVariant
