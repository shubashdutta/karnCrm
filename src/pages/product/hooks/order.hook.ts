import { orderService } from "@/services/order.service"
import { useQuery } from "@tanstack/react-query"

const OrderKey = ["orderList"]

export const useGetOrderList = () => {
  return useQuery({
    queryKey: OrderKey,
    queryFn: () => orderService.getOrderList(),
  })
}
