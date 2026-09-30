import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type";
import { toast } from "react-toastify";
import { KEYS } from "@/constant/keys";
import { END_POINT } from "@/constant/end-point";

const useDeleteProduct = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();

  const deleteProductData = async (ids: string | string[]) => {
    const payload = { ids: Array.isArray(ids) ? ids : [ids] };
    const response = await axiosInstance.delete(
      END_POINT.PRODUCT.BULK_DELETE,
      {
        data: payload,
      },
    );
    return response.data;
  };

  const { mutate, isPending } = useMutation<
    IApiResponseType<null>,
    IApiErrorResponse,
    string | string[]
  >({
    mutationFn: deleteProductData,
    onSuccess: (res) => {
      onSuccess?.();
      queryClient.invalidateQueries({ queryKey: [KEYS.products] });
      toast.success(res?.message || "Product deleted successfully");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete product. Please try again.",
      );
    },
  });

  const deleteProduct = (ids: string | string[]) => {
    mutate(ids);
  };

  return {
    isPending,
    deleteProduct,
  };
};

export default useDeleteProduct;
