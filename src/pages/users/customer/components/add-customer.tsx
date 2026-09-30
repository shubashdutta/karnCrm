import { useForm } from "react-hook-form"
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddCustomer from "../hooks/use-add-customer"
import CustomerForm from "./customer-form"
import type { ICustomerFormPayload } from "../type"

interface AddCustomerProps {
  onClose: () => void
}

const AddCustomer = ({ onClose }: AddCustomerProps) => {
  const form = useForm<ICustomerFormPayload>({
    defaultValues: {
      name: "",
      email: "",
      phoneNo: "",
    },
  })

  const { addCustomer, isPending } = useAddCustomer(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: ICustomerFormPayload) => {
    addCustomer(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Create"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <CustomerForm />
    </ExtendedForm>
  )
}

export default AddCustomer
