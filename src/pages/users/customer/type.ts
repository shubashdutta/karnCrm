export interface ICustomer {
  id: string
  name: string
  email: string
  phoneNo: string
  totalOrder: number
  totalSpent: string
  status: "active" | "blocked"
  joinedDate: string
}

export interface ICustomerFormPayload {
  name: string
  email: string
  phoneNo: string
}
