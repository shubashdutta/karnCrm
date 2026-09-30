import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { ICustomer, ICustomerFormPayload } from "../type"

const useEditCustomer = (customer: ICustomer, onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const editCustomer = async (data: ICustomerFormPayload) => {
    const response = await axiosInstance.put(
      END_POINT.CUSTOMER.UPDATE.replace(":id", customer.id),
      data
    )
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<ICustomer>,
    IApiErrorResponse,
    ICustomerFormPayload
  >({
    mutationFn: editCustomer,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.customers] })
      toast.success(res?.message ?? "Customer updated successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update customer. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    editCustomer: mutate,
  }
}

export default useEditCustomer
