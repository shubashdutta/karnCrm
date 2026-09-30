import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type";
import { toast } from "react-toastify";
import { KEYS } from "@/constant/keys";
import { END_POINT } from "@/constant/end-point";
import type { ProductStatusField } from "../type";

interface ChangeStatusPayload {
  id: string;
  field: ProductStatusField;
  value: boolean;
}

const useChangeProductStatus = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();

  const changeStatus = async ({ id, field, value }: ChangeStatusPayload) => {
    const response = await axiosInstance.put(
      END_POINT.PRODUCT.UPDATE_STATUS.replace(":id", id),
      { field, value },
    );
    return response.data;
  };

  const { mutate, isPending, variables } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    ChangeStatusPayload
  >({
    mutationFn: changeStatus,
    onSuccess: (res) => {
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: [KEYS.products] });
      toast.success(res?.message ?? "Product status updated successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update status. Please try again.",
      );
    },
  });

  const handleStatusChange = (payload: ChangeStatusPayload) => {
    mutate(payload);
  };

  return {
    isPending,
    variables,
    handleStatusChange,
  };
};

export default useChangeProductStatus;
