import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type";
import { toast } from "react-toastify";
import { KEYS } from "@/constant/keys";
import { END_POINT } from "@/constant/end-point";

interface ChangeStatusPayload {
  id: string;
  value: boolean;
}

const useChangeUserStatus = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();

  const changeStatus = async ({ id, value }: ChangeStatusPayload) => {
    const response = await axiosInstance.put(
      END_POINT.USER.UPDATE_STATUS.replace(":id", id),
      { isActive: value },
    );
    return response.data;
  };

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    ChangeStatusPayload
  >({
    mutationFn: changeStatus,
    onSuccess: (res) => {
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: [KEYS.users] });
      toast.success(res?.message ?? "User status updated successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to update status. Please try again.",
      );
    },
  });

  return {
    isPending,
    handleStatusChange: mutate,
  };
};

export default useChangeUserStatus;
