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
      businessEmail: vendor.businessEmail ?? vendor.email ?? "",
      businessPhone: vendor.businessPhone ?? vendor.phoneNo ?? "",
      category: vendor.category,
      address: vendor.address ?? vendor.location ?? "",
      logo: vendor.logo ?? undefined,
      businessRegistrationNumber:
        vendor.businessRegistrationNumber ??
        vendor.businessRegistrationNo ??
        "",
      panNumber: vendor.panNumber ?? vendor.permanentAccountNo ?? "",
      documents: {
        registrationCertificate:
          vendor.documents?.registrationCertificate ??
          vendor.businessRegistrationDocument ??
          undefined,
        panCard:
          vendor.documents?.panCard ?? vendor.panVatDocument ?? undefined,
      },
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
