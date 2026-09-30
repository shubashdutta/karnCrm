import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { ICustomer, ICustomerFormPayload } from "../type"

const useAddCustomer = (onSuccess: () => void) => {
  const queryClient = useQueryClient()

  const addCustomer = async (data: ICustomerFormPayload) => {
    const response = await axiosInstance.post(END_POINT.CUSTOMER.CREATE, data)
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<ICustomer>,
    IApiErrorResponse,
    ICustomerFormPayload
  >({
    mutationFn: addCustomer,
    onSuccess: (res) => {
      onSuccess()
      queryClient.invalidateQueries({ queryKey: [KEYS.customers] })
      toast.success(res?.message ?? "Customer created successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create customer. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addCustomer: mutate,
  }
}

export default useAddCustomer
