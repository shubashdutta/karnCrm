export interface IVendor {
  id: string
  businessName: string
  businessEmail?: string
  businessPhone?: string
  category: string
  address?: string
  logo?: string | null
  createdAt?: string
  joinedDate: string
  status: "ACTIVE" | "INACTIVE"
  businessRegistrationNumber?: string
  panNumber?: string
  documents?: {
    registrationCertificate?: string | null
    panCard?: string | null
  }
  email?: string
  phoneNo?: string
  location?: string
  documentType?: "business" | "company"
  businessRegistrationNo?: string
  permanentAccountNo?: string
  businessRegistrationDocument?: string | null
  panVatDocument?: string | null
  tinDocument?: string | null
  bank?: string
  accountName?: string
  accountNumber?: string
  bankBranch?: string
}
