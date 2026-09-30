import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type";
import { toast } from "react-toastify";
import { KEYS } from "@/constant/keys";
import { END_POINT } from "@/constant/end-point";

const useDeleteRole = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();

  const deleteRole = async (id: string) => {
    const response = await axiosInstance.delete(
      END_POINT.ROLE.DELETE.replace(":id", id),
    );
    return response.data;
  };

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string
  >({
    mutationFn: deleteRole,
    onSuccess: (res) => {
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: [KEYS.roles] });
      toast.success(res?.message || "Role deleted successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete role. Please try again.",
      );
    },
  });

  return {
    isPending,
    deleteRole: mutate,
  };
};

export default useDeleteRole;
