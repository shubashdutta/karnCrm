import { KEYS } from "@/constant/keys"
import type { IApiErrorResponse } from "@/lib/type"
import {
  VendorService,
  type CreateVendorUserPayload,
} from "@/services/vedorUser.services"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

interface CreateVendorUserVariables {
  id: string
  payload: CreateVendorUserPayload
}

export const useCreateVendorUser = (onSuccess?: () => void) => {
  const queryClient = useQueryClient()

  return useMutation<unknown, IApiErrorResponse, CreateVendorUserVariables>({
    mutationFn: ({ id, payload }) => VendorService.createVendorUser(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEYS.vendors] })
      toast.success("Vendor user created successfully")
      onSuccess?.()
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create vendor user. Please try again."
      )
    },
  })
}
