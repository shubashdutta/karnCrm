import VendorStatusBadge from "./vendor-status-badge"
import type { IVendor } from "../type"

const Field = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <p className="mb-1 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
      {label}
    </p>
    <p className="text-sm text-tertiary-100">{value || "—"}</p>
  </div>
)

const ViewVendor = ({ vendor }: { vendor: IVendor }) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-medium text-tertiary-100">
            {vendor.businessName}
          </p>
          <p className="text-sm text-tertiary-300">{vendor.category}</p>
        </div>
        <VendorStatusBadge status={vendor.status} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Email" value={vendor.email} />
        <Field label="Phone No." value={vendor.phoneNo} />
        <Field label="Location" value={vendor.location} />
        <Field label="Joined Date" value={vendor.joinedDate} />
        <Field
          label="Business Registration No."
          value={vendor.businessRegistrationNo}
        />
        <Field
          label="Permanent Account No."
          value={vendor.permanentAccountNo}
        />
      </div>

      <div>
        <p className="mb-2 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
          Bank Verification Info
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Bank" value={vendor.bank} />
          <Field label="Account Name" value={vendor.accountName} />
          <Field label="Account Number" value={vendor.accountNumber} />
          <Field label="Bank Branch" value={vendor.bankBranch} />
        </div>
      </div>
    </div>
  )
}

export default ViewVendor
