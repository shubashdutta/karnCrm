import { ExpiryService } from "@/services/expiry.services"
import { useQuery } from "@tanstack/react-query"

const ExpryKey = ["expriy"]

export const useGetExpryProductList = () => {
  return useQuery({
    queryKey: ExpryKey,
    queryFn: () => ExpiryService.getExpryProduct(),
  })
}
