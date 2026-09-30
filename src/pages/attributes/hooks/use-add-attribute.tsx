import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IAttribute } from "../type"

interface AttributeValueOption {
  value: string
  code?: string
}

interface AddAttributeValuesPayload {
  attributeId: string
  options: AttributeValueOption[]
}

const useAddAttribute = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addAttributeValues = async ({
    attributeId,
    options,
  }: AddAttributeValuesPayload) => {
    // One POST per value, matching the { attributeId, value } shape.
    // ASSUMPTION: `code` isn't in the confirmed payload shape — sending
    // it only if present, in case the backend does accept it optionally.
    // If color codes are stored differently, this needs adjusting.
    const requests = options.map((option) =>
      axiosInstance.post(END_POINT.ATTRIBUTE_VALUES.CREATE, {
        attributeId,
        value: option.value,
        ...(option.code ? { code: option.code } : {}),
      })
    )

    const results = await Promise.all(requests)
    return results.map((res) => res.data)
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IAttribute>[],
    IApiErrorResponse,
    AddAttributeValuesPayload
  >({
    mutationFn: addAttributeValues,
    onSuccess: () => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.attributes] })
      toast.success("Attribute values added successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to add attribute values. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addAttribute: mutate,
  }
}

export default useAddAttribute
