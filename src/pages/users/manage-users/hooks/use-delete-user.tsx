import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type";
import { toast } from "react-toastify";
import { KEYS } from "@/constant/keys";
import { END_POINT } from "@/constant/end-point";

const useDeleteUser = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();

  const deleteUserData = async (ids: string | string[]) => {
    const payload = { ids: Array.isArray(ids) ? ids : [ids] };
    const response = await axiosInstance.delete(END_POINT.USER.BULK_DELETE, {
      data: payload,
    });
    return response.data;
  };

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteUserData,
    onSuccess: (res) => {
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: [KEYS.users] });
      toast.success(res?.message || "User deleted successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete user. Please try again.",
      );
    },
  });

  return {
    isPending,
    deleteUser: mutate,
  };
};

export default useDeleteUser;
