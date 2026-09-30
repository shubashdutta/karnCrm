export interface IExpireProduct {
  id: string
  code: string
  name: string
  category: string
  stockLeft: number
  createdAt: string
  daysLeft: string
  status: "safe" | "expiring soon" | "critical" | "expired"
}