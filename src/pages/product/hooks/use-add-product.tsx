import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { ProductFormSchemaType } from "../schema"
import { uploadImages } from "@/hooks/use-upload-images"

/**
 * Maps the wizard form state to the nested /products API shape.
 *
 * The UI does not currently expose dedicated controls for a few API fields,
 * so we preserve the existing form and fill those values with safe defaults or
 * the closest available input value.
 */
export const buildProductPayload = (
  data: ProductFormSchemaType,
  uploadedImageUrls: string[]
) => {
  const sourceVariants =
    data.variants.length > 0
      ? data.variants
      : [
          {
            id: data.slug || data.productName || "default-variant",
            label: data.productName || "Default variant",
            attributes: [],
            varientImage: [],
            // isDefault: true,
            sku: data.slug || data.productName || "DEFAULT-SKU",
            price: 0,
            stock: 0,
            alertStock: data.lowStockAlert,
          },
        ]
  console.log("🚀 ~ buildProductPayload ~ sourceVariants:", sourceVariants)

  return {
    categoryId: data.categoryId,
    brandId: data.brandId,
    productImage: uploadedImageUrls,
    name: data.productName,
    slug: data.slug,
    shortDescription: data.shortDescription,
    description: data.description,
    isConsumable: data.isConsumable,
    featured: data.featured,
    hasVariants: data.hasVariants,
    newArrival: data.newArrival,
    schedulePublish: data.schedulePublish ?? null,
    variants: sourceVariants.map((variant, index) => ({
      barcode: variant.sku,
      manufacturerSku: variant.sku,
      weight: data.weight,
      varientImage: [] as string[],
      isDefault: index === 0,
      attributes: variant.attributes,
      vendorListing: {
        sku: variant.sku,
        price: variant.price,
        comparePrice: variant.price,
      },
      stock: {
        warehouseId: "7ced14c0-3426-4a3d-aa87-a2e2ada96b62",
        quantity: 10,
        damagedQuantity: 0,
        // not work
      },
    })),
  }
}

const useAddProduct = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addProduct = async (data: ProductFormSchemaType) => {
    // Images arrive as File objects from the picker; upload the pending
    // ones and keep any that are already URLs (e.g. re-submission after a
    // validation error), then build the JSON payload from the URLs.
    const pendingFiles = data.productImage.filter(
      (img): img is File => img instanceof File
    )
    const alreadyUploaded = data.productImage.filter(
      (img): img is string => typeof img === "string"
    )
    const newlyUploadedUrls =
      pendingFiles.length > 0 ? await uploadImages(pendingFiles) : []

    const uploadedImageUrls = [...alreadyUploaded, ...newlyUploadedUrls]

    const response = await axiosInstance.post(
      END_POINT.PRODUCT.CREATE,
      buildProductPayload(data, uploadedImageUrls)
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<unknown>,
    IApiErrorResponse,
    ProductFormSchemaType
  >({
    mutationFn: addProduct,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.products] })
      toast.success(res?.message ?? "Product created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create product. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addProduct: mutate,
  }
}

export default useAddProduct
