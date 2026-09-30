export interface ISupplier {
  id: string
  code: string
  companyName: string
  contactPerson: string
  email: string
  phoneNo: string
  category: string
  productCount: number
  lastPurchaseDate: string
}

export interface ISupplierDetail extends ISupplier {
  businessRegistrationNumber: string
  designation: string
  telephoneNumber: string
  website: string
  businessLogo?: string | null
  businessDocuments?: string[]
  categories: string[]
  brands: string[]
  preferredCurrency: string
  paymentTerms: string
  averageDeliveryTime: string
}
