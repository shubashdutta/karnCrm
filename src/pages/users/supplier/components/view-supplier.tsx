/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
import { Loader2 } from "lucide-react"
import useGetSupplierDetail from "../hooks/use-get-supplier-detail"

const Field = ({
  label,
  value,
}: {
  label: string
  value?: string | number
}) => (
  <div>
    <p className="mb-1 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
      {label}
    </p>
    <p className="text-sm text-tertiary-100">{value || "—"}</p>
  </div>
)

const ViewSupplier = ({ supplierId }: { supplierId: string }) => {
  const { data: supplier, isLoading } = useGetSupplierDetail(supplierId)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <Loader2 className="h-5 w-5 animate-spin text-primary-500" />
      </div>
    )
  }

  if (!supplier) {
    return (
      <p className="py-6 text-center text-sm text-tertiary-300">
        Supplier not found.
      </p>
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-lg font-medium text-tertiary-100">
          {supplier.companyName}
        </p>
        <p className="text-sm text-tertiary-300">Code: {supplier.code}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Contact Person" value={supplier.contactPerson} />
        <Field label="Designation" value={supplier.designation} />
        <Field label="Email" value={supplier.email} />
        <Field label="Phone Number" value={supplier.phoneNo} />
        <Field label="Telephone Number" value={supplier.telephoneNumber} />
        <Field label="Website" value={supplier.website} />
        <Field
          label="Business Registration No."
          value={supplier.businessRegistrationNumber}
        />
        <Field label="Last Purchase" value={supplier.lastPurchaseDate} />
      </div>

      <div>
        <p className="mb-2 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
          Business Info
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Categories" value={supplier.categories?.join(", ")} />
          <Field label="Brands" value={supplier.brands?.join(", ")} />
          <Field
            label="Preferred Currency"
            value={supplier.preferredCurrency}
          />
          <Field label="Payment Terms" value={supplier.paymentTerms} />
          <Field
            label="Average Delivery Time"
            value={supplier.averageDeliveryTime}
          />
          <Field label="No. of Products" value={supplier.productCount} />
        </div>
      </div>
    </div>
  )
}

export default ViewSupplier
