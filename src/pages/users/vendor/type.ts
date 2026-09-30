export interface IVendor {
  id: string
  businessName: string
  email: string
  phoneNo: string
  category: string
  location: string
  joinedDate: string
  status: "ACTIVE" | "INACTIVE"
  documentType: "business" | "company"
  businessRegistrationNo: string
  permanentAccountNo: string
  businessRegistrationDocument?: string | null
  panVatDocument?: string | null
  tinDocument?: string | null
  bank: string
  accountName: string
  accountNumber: string
  bankBranch: string
}
