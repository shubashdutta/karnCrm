import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useEditVendor from "../hooks/use-edit-vendor"
import { VendorFormSchema, type VendorFormSchemaType } from "../schema"
import { VendorForm } from "./vendor-form"
import type { IVendor } from "../type"

interface EditVendorProps {
  vendor: IVendor
  onClose: () => void
}

const EditVendor = ({ vendor, onClose }: EditVendorProps) => {
  const form = useForm<VendorFormSchemaType>({
    resolver: zodResolver(VendorFormSchema),
    defaultValues: {
      businessName: vendor.businessName,
      email: vendor.email,
      phoneNo: vendor.phoneNo,
      category: vendor.category,
      location: vendor.location,
      businessRegistrationNo: vendor.businessRegistrationNo,
      permanentAccountNo: vendor.permanentAccountNo,
      documentType: vendor.documentType,
      businessRegistrationDocument:
        vendor.businessRegistrationDocument ?? undefined,
      panVatDocument: vendor.panVatDocument ?? undefined,
      tinDocument: vendor.tinDocument ?? undefined,
      bank: vendor.bank,
      accountName: vendor.accountName,
      accountNumber: vendor.accountNumber,
      bankBranch: vendor.bankBranch,
    },
  })

  const { editVendor, isPending } = useEditVendor(vendor, () => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: VendorFormSchemaType) => {
    editVendor(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Save"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <VendorForm />
    </ExtendedForm>
  )
}

export default EditVendor
