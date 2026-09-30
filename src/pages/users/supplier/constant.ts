export const SUPPLIER_STEPS = [
  { id: 1, title: "Basic Info" },
  { id: 2, title: "Business Info" },
  { id: 3, title: "Preview" },
] as const

export const SUPPLIER_DESIGNATION_OPTIONS = [
  { label: "Owner", value: "Owner" },
  { label: "Director", value: "Director" },
  { label: "Sales Manager", value: "Sales Manager" },
  { label: "Procurement Manager", value: "Procurement Manager" },
  { label: "Account Manager", value: "Account Manager" },
]

export const SUPPLIER_CURRENCY_OPTIONS = [
  { label: "NPR", value: "NPR" },
  { label: "USD", value: "USD" },
  { label: "INR", value: "INR" },
  { label: "EUR", value: "EUR" },
]

export const SUPPLIER_PAYMENT_TERMS_OPTIONS = [
  { label: "100% Cash/Bank Transfer Before Delivery", value: "100_before" },
  { label: "50% Advance, 50% on Delivery", value: "50_50" },
  { label: "Net 15 Days", value: "net_15" },
  { label: "Net 30 Days", value: "net_30" },
  { label: "Cash on Delivery", value: "cod" },
]

export const SUPPLIER_FORM_DEFAULT_VALUES = {
  companyName: "",
  businessRegistrationNumber: "",
  contactPerson: "",
  designation: "",
  phoneNumber: "",
  telephoneNumber: "",
  email: "",
  website: "",
  businessLogo: undefined,
  businessDocuments: [],
  categories: [],
  brands: [],
  preferredCurrency: "",
  paymentTerms: "",
  averageDeliveryTime: "",
}
