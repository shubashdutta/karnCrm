import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { KEYS } from "@/constant/keys"
import { END_POINT } from "@/constant/end-point"

const useDeleteCustomer = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient()

  const deleteCustomerData = async (id: string) => {
    const response = await axiosInstance.delete(
      END_POINT.CUSTOMER.DELETE.replace(":id", id)
    )
    return response.data
  }

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string
  >({
    mutationFn: deleteCustomerData,
    onSuccess: (res) => {
      onSuccess?.()
      queryClient.invalidateQueries({ queryKey: [KEYS.customers] })
      toast.success(res?.message || "Customer deleted successfully")
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete customer. Please try again."
      )
    },
  })

  const deleteCustomer = (id: string) => {
    mutate(id)
  }

  return {
    isPending,
    deleteCustomer,
  }
}

export default useDeleteCustomer
