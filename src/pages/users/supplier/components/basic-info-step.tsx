import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"
import { InputImage } from "@/components/extended-components/input-image"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"
import { SUPPLIER_DESIGNATION_OPTIONS } from "../constant"
import type { SupplierFormSchemaType } from "../schema"

const BasicInfoStep = () => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-sm font-semibold text-tertiary-100">
        Basic Info
      </h2>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <InputField<SupplierFormSchemaType>
            name="companyName"
            label="Company Name"
            placeholder="Enter Company Name"
          />
          <InputField<SupplierFormSchemaType>
            name="businessRegistrationNumber"
            label="Business Registration Number"
            placeholder="Registration No."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField<SupplierFormSchemaType>
            name="contactPerson"
            label="Contact Person"
            placeholder="Name Contact Person"
          />
          <InputSelect<SupplierFormSchemaType>
            name="designation"
            title="Designation"
            placeholder="Select Designation"
            options={SUPPLIER_DESIGNATION_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField<SupplierFormSchemaType>
            name="phoneNumber"
            label="Phone Number"
            placeholder="Enter Phone Number"
          />
          <InputField<SupplierFormSchemaType>
            name="telephoneNumber"
            label="Telephone Number"
            placeholder="Enter Telephone No."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputField<SupplierFormSchemaType>
            name="email"
            label="Email"
            placeholder="Enter email"
          />
          <InputField<SupplierFormSchemaType>
            name="website"
            label="Website"
            placeholder="Web link"
          />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-medium text-tertiary-100">
            Supplier Logo
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <InputImage<SupplierFormSchemaType>
              name="businessLogo"
              title="Business Logo"
              isRequired
            />
            <InputMultiFile<SupplierFormSchemaType>
              name="businessDocuments"
              title="Business Documents"
              isRequired
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BasicInfoStep
