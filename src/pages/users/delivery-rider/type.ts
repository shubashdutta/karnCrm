export interface IDeliveryRider {
  id: string
  name: string
  email: string
  phoneNo: string
  company: string
  assignRoute: string
  totalOrder: number
  totalAmt: string
  status: "active" | "blocked"
  joinedDate: string
}