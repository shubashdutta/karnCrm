import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddVendor from "../hooks/use-add-vendor"
import { VendorFormSchema, type VendorFormSchemaType } from "../schema"
import { VendorForm } from "./vendor-form"

interface AddVendorProps {
  onClose: () => void
}

const AddVendor = ({ onClose }: AddVendorProps) => {
  const form = useForm<VendorFormSchemaType>({
    resolver: zodResolver(VendorFormSchema),
    defaultValues: {
      businessName: "",
      email: "",
      phoneNo: "",
      category: "",
      location: "",
      businessRegistrationNo: "",
      permanentAccountNo: "",
      documentType: "business",
      businessRegistrationDocument: undefined,
      panVatDocument: undefined,
      tinDocument: undefined,
      bank: "",
      accountName: "",
      accountNumber: "",
      bankBranch: "",
    },
  })

  const { addVendor, isPending } = useAddVendor(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: VendorFormSchemaType) => {
    addVendor(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Create"
      isSubmitting={isPending}
    >
      <VendorForm />
    </ExtendedForm>
  )
}

export default AddVendor
