import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { AttributeFormSchemaType } from "../schema"
import type { IAttribute } from "../type"

const useEditAttribute = (attribute: IAttribute, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editAttribute = async (data: AttributeFormSchemaType) => {
    const originalIds = new Set(attribute?.values?.map((o) => o.id))
    const submittedIds = new Set(
      data.options.filter((o) => o.id).map((o) => o.id)
    )

    const toCreate = data.options.filter((o) => !o.id)
    const toUpdate = data.options.filter((o) => o.id && originalIds.has(o.id))
    const toDelete = attribute?.values?.filter((o) => !submittedIds.has(o.id))

    // ASSUMPTION: these three endpoints exist as separate per-value
    // operations, mirroring the { attributeId, value } shape confirmed
    // for creation. If your backend instead supports one bulk PUT with
    // the full options array, this whole diff can be replaced with a
    // single request — tell me and I'll simplify.
    const createRequests = toCreate.map((option) =>
      axiosInstance.post(END_POINT.ATTRIBUTE_VALUES.CREATE, {
        attributeId: attribute.id,
        value: option.value,
        ...(option.code ? { code: option.code } : {}),
      })
    )

    const updateRequests = toUpdate.map((option) =>
      axiosInstance.put(
        END_POINT.ATTRIBUTE.UPDATE.replace(":id", attribute?.id) +
          `?id=${option.id!}`,
        {
          value: option.value,
          ...(option.code ? { code: option.code } : {}),
        }
      )
    )

    const deleteRequests = toDelete.map((option) =>
      axiosInstance.delete(
        END_POINT.ATTRIBUTE_VALUES.DELETE.replace(":id", option.id)
      )
    )

    await Promise.all([...createRequests, ...updateRequests, ...deleteRequests])

    return { message: "Attribute updated successfully" }
  }

  const { mutate, isPending, error } = useMutation<
    { message: string },
    IApiErrorResponse,
    AttributeFormSchemaType
  >({
    mutationFn: editAttribute,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.attributes] })
      toast.success(res.message)
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update attribute. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editAttribute: mutate,
  }
}

export default useEditAttribute
